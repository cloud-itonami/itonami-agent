"""Trusted fixture-controller consumer of the pinned Amu KRC1/KOR1 contract."""

from dataclasses import dataclass
import hashlib
import re
import struct


MODEL = b"amu-resident-fixture-v1"
NODE = b"amu-fixture-node-v1"
KRO_PAYLOAD_LIMIT = 66_116
KLR_LIMIT = 66_112
FINISH = {b":stop": 1, b":length": 2}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def require(condition, message):
    if not condition:
        raise ValueError(message)


@dataclass(frozen=True)
class Attempt:
    pair: bytes
    run: str
    tuple_sha256: str
    approval_sha256: str
    http_body_sha256: str
    klm_sha256: str
    output_cap: int

    def __post_init__(self):
        require(len(self.pair) == 32 and any(self.pair[:16]) and any(self.pair[16:]), "invalid session/turn")
        require(re.fullmatch(r"[0-9a-f]{32}", self.run) and int(self.run, 16), "invalid original generation")
        for field in (self.tuple_sha256, self.approval_sha256, self.http_body_sha256, self.klm_sha256):
            require(re.fullmatch(r"[0-9a-f]{64}", field), "invalid expected digest")
        require(1 <= self.output_cap <= 4096, "invalid approved output limit")

    def query(self):
        # This controller only queries the original first attempt.
        return struct.pack("<I4sI32s32sI", 76, b"KRC1", 7, self.pair, self.run.encode("ascii"), 1)


@dataclass(frozen=True)
class Recovery:
    status: str
    klr: bytes = b""
    kor: bytes = b""
    stdout: bytes = b""
    response_id: str = ""
    finish: str = ""
    usage: tuple = ()

    def stdout_sha256(self, observed):
        require(self.status == "eligible", "only kind 12 qualifies stdout")
        require(observed == self.stdout, "stdout bytes disagree with the same-attempt completion and LF")
        return digest(observed)


def parse_klr(klr, output_cap):
    require(64 <= len(klr) <= KLR_LIMIT, "invalid KLR1 size")
    magic, version, wire, tag, text, finish, code, message, inp, out, retry, total, r0, r1 = struct.unpack_from(
        "<4s7I2Q4I", klr
    )
    require((magic, version, wire, r0, r1) == (b"KLR1", 1, 11, 0, 0), "invalid KLR1 header")
    require(total == text + finish + code + message == len(klr) - 64, "invalid KLR1 span lengths")
    for start, size in ((64, text), (64 + text, finish), (64 + text + finish, code), (64 + text + finish + code, message)):
        klr[start:start + size].decode("utf-8")
    if tag == 1:
        require(text <= 65_536 and 1 <= finish <= 512 and klr[64 + text:65 + text] == b":"
                and code == message == retry == 0 and inp < 2**63 and out <= output_cap, "invalid KLR1 completion")
    else:
        require(tag == 2 and text == finish == inp == out == 0 and 1 <= code <= 512 and klr[64:65] == b":"
                and message <= 65_536 and retry in (0, 1), "invalid KLR1 error")
    return tag, klr[64:64 + text], klr[64 + text:64 + text + finish], inp, out


def decode_lookup(attempt, kind, reply_pair, payload):
    """Decode one reply from the currently authenticated, serialized KRO1 stream."""
    require(reply_pair == attempt.pair, "lookup reply pair mismatch")
    require(len(payload) <= KRO_PAYLOAD_LIMIT, "oversized lookup reply")
    if kind in (6, 8):
        require(not payload, "unknown/missing must have no payload")
        return Recovery("unknown" if kind == 6 else "missing")
    require(kind in (12, 13, 14) and len(payload) >= 4, "unexpected lookup reply")
    size, = struct.unpack_from("<I", payload)
    require(64 <= size <= KLR_LIMIT and size <= len(payload) - 4, "invalid lookup KLR1 length")
    klr = payload[4:4 + size]
    kor = payload[4 + size:]
    tag, text, finish, inp, out = parse_klr(klr, attempt.output_cap)
    if kind != 12:
        require(not kor, "non-eligible result carried trailing evidence")
        return Recovery("legacy-absent" if kind == 13 else "committed-ineligible", klr)
    require(tag == 1 and finish in FINISH and inp + out < 2**63, "ineligible completion")
    require(459 <= len(kor) <= 490 and kor[:4] == b"KOR1", "invalid KOR1 frame")
    expected = (attempt.tuple_sha256.encode("ascii") + attempt.approval_sha256.encode("ascii")
                + attempt.pair + attempt.run.encode("ascii") + struct.pack("<I", 1)
                + attempt.http_body_sha256.encode("ascii") + attempt.klm_sha256.encode("ascii")
                + digest(klr).encode("ascii"))
    require(kor[4:392] == expected, "KOR1 attempt or digest binding mismatch")
    require(struct.unpack_from("<IQQI", kor, 392) == (FINISH[finish], inp, out, 200),
            "KOR1 finish, usage or HTTP status mismatch")
    model_end, node_end = 416 + len(MODEL), 416 + len(MODEL) + len(NODE)
    require(kor[416:model_end] == MODEL and kor[model_end:node_end] == NODE, "unregistered origin identity")
    identifier = kor[node_end:]
    require(re.fullmatch(rb"[A-Za-z0-9._-]{1,32}", identifier), "invalid origin response ID")
    return Recovery("eligible", klr, kor, text + b"\n", identifier.decode("ascii"),
                    finish[1:].decode("ascii"), (inp, out, inp + out))
