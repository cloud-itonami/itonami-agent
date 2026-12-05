"""Darwin process sampling for the fixture and pinned product acceptance."""

import ctypes
import os
import threading
import time


INTERVAL = 0.1
IDLE_SECONDS = 0.55


class RusageInfoV4(ctypes.Structure):
    # macOS sys/resource.h: UUID followed by the rusage_info_v4 counters.
    _fields_ = [("uuid", ctypes.c_uint8 * 16), ("counters", ctypes.c_uint64 * 35)]


class ProcTaskInfo(ctypes.Structure):
    # macOS sys/proc_info.h, PROC_PIDTASKINFO response.
    _fields_ = [("virtual_size", ctypes.c_uint64), ("resident_size", ctypes.c_uint64),
                ("times", ctypes.c_uint64 * 4), ("scheduler_counters", ctypes.c_int32 * 12)]


class DarwinProcesses:
    def __init__(self):
        library = ctypes.CDLL("/usr/lib/libproc.dylib", use_errno=True)
        self.rusage = library.proc_pid_rusage
        self.rusage.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_void_p]
        self.taskinfo = library.proc_pidinfo
        self.taskinfo.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_uint64, ctypes.c_void_p, ctypes.c_int]
        self.children = library.proc_listchildpids
        self.children.argtypes = [ctypes.c_int, ctypes.c_void_p, ctypes.c_int]
        self.pidpath = library.proc_pidpath
        self.pidpath.argtypes = [ctypes.c_int, ctypes.c_void_p, ctypes.c_uint32]
        system = ctypes.CDLL("/usr/lib/libSystem.B.dylib", use_errno=True)
        self.csops = system.csops
        self.csops.argtypes = [ctypes.c_int, ctypes.c_uint, ctypes.c_void_p, ctypes.c_size_t]

    def code_directory_hash(self, pid):
        # Darwin CS_OPS_CDHASH returns the executing CodeDirectory identity.
        value = ctypes.create_string_buffer(20)
        if self.csops(pid, 5, value, len(value)) != 0:
            error = ctypes.get_errno()
            raise OSError(error, f"cannot read CodeDirectory for PID {pid}: {os.strerror(error)}")
        return value.raw.hex()

    def executable(self, pid):
        # PROC_PIDPATHINFO_MAXSIZE in sys/proc_info.h.
        path = ctypes.create_string_buffer(4096)
        if self.pidpath(pid, path, len(path)) <= 0:
            error = ctypes.get_errno()
            raise OSError(error, f"cannot identify PID {pid}: {os.strerror(error)}")
        return os.fsdecode(path.value)

    def measure(self, pid):
        task = ProcTaskInfo()
        record = RusageInfoV4()
        if (self.taskinfo(pid, 4, 0, ctypes.byref(task), ctypes.sizeof(task)) != ctypes.sizeof(task)
                or self.rusage(pid, 4, ctypes.byref(record)) != 0):
            error = ctypes.get_errno()
            raise OSError(error, f"cannot sample PID {pid}: {os.strerror(error)}")
        return {"pid": pid, "rss_bytes": task.resident_size,
                "rusage_resident_bytes": record.counters[6], "physical_footprint_bytes": record.counters[7],
                "lifetime_peak_footprint_bytes": record.counters[28]}

    def subtree(self, root):
        result = [root]
        children = (ctypes.c_int * 256)()
        for pid in result:
            n = self.children(pid, children, ctypes.sizeof(children))
            if not 0 <= n < len(children):
                raise RuntimeError(f"incomplete child process census for PID {pid}")
            result.extend(child for child in children[:n] if child and child not in result)
        return result


class Samples:
    def __init__(self, collect, phase="startup", interval=INTERVAL):
        self.collect = collect
        self.phase = phase
        self.interval = interval
        self.origin = None
        self.samples = []
        self.available = threading.Condition()
        self.error = None
        self.stop = threading.Event()
        self.thread = threading.Thread(target=self.watch)

    def __enter__(self):
        self.origin = time.monotonic()
        self.thread.start()
        return self

    def __exit__(self, exc_type, *_):
        self.stop.set()
        self.thread.join()
        if self.error and exc_type is None:
            raise self.error

    def idle(self, phase):
        self.phase = phase
        time.sleep(IDLE_SECONDS)
        self.ensure_samples()

    def ensure_samples(self, count=2):
        phase = self.phase
        with self.available:
            ready = self.available.wait_for(
                lambda: self.error or sum(s["phase"] == phase for s in self.samples) >= count,
                timeout=max(5, count * self.interval * 2))
            if self.error:
                raise self.error
            if not ready:
                raise TimeoutError(f"insufficient memory samples in {phase}")

    def capture(self, processes, trigger):
        phase, began = self.phase, time.monotonic()
        sample = {"t_s": round(began - self.origin, 6), "phase": phase, "trigger": trigger,
                  **self.collect(processes)}
        sample["end_t_s"] = round(time.monotonic() - self.origin, 6)
        with self.available:
            self.samples.append(sample)
            self.available.notify_all()
        return sample

    def watch(self):
        try:
            processes = DarwinProcesses()
            while not self.stop.is_set():
                start = time.monotonic()
                self.capture(processes, "interval")
                self.stop.wait(max(0, self.interval - (time.monotonic() - start)))
        except Exception as error:
            with self.available:
                self.error = error
                self.available.notify_all()


def product_totals(measured):
    return {"product": measured, "product_rss_bytes": sum(p["rss_bytes"] for p in measured),
            "product_physical_footprint_bytes": sum(p["physical_footprint_bytes"] for p in measured)}
