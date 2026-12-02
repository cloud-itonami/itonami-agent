"""Offline negative controls for the fixture controller, independent of Amu's writer."""

from dataclasses import replace
import struct
import unittest

from resident_origin_receipt import Attempt, MODEL, NODE, decode_lookup, digest


class OriginLookupTest(unittest.TestCase):
    def setUp(self):
        self.attempt = Attempt(bytes.fromhex("01" * 16 + "02" * 16), "3" * 32, "4" * 64,
                               "5" * 64, "6" * 64, "7" * 64, 9)
        self.text = "合成結果: 予算12、決算9。".encode()
        value = self.text + b":stop"
        self.klr = struct.pack("<4s7I2Q4I", b"KLR1", 1, 11, 1, len(self.text), 5, 0, 0,
                               7, 4, 0, len(value), 0, 0) + value
        self.prefix = struct.pack("<I", len(self.klr)) + self.klr
        a = self.attempt
        self.kor = (b"KOR1" + (a.tuple_sha256 + a.approval_sha256).encode() + a.pair + a.run.encode()
                    + struct.pack("<I", 1) + (a.http_body_sha256 + a.klm_sha256 + digest(self.klr)).encode()
                    + struct.pack("<IQQI", 1, 7, 4, 200) + MODEL + NODE + b"fixture-id")

    def test_selector(self):
        a = self.attempt
        self.assertEqual(a.query(), b"\x4c\0\0\0KRC1\x07\0\0\0" + a.pair + a.run.encode() + b"\x01\0\0\0")
        for invalid in ({"run": "A" * 32}, {"run": "0" * 32}, {"pair": b"\0" * 16 + a.pair[16:]}):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                replace(a, **invalid)

    def test_stdout_is_exact_utf8_with_lf(self):
        result = decode_lookup(self.attempt, 12, self.attempt.pair, self.prefix + self.kor)
        stdout = self.text + b"\n"
        self.assertEqual(result.stdout_sha256(stdout), digest(stdout))
        self.assertNotEqual(result.stdout_sha256(stdout), digest(self.klr))
        self.assertEqual(result.usage, (7, 4, 11))
        for wrong in (self.text, self.text + b"\r\n", stdout + b"\n"):
            with self.assertRaises(ValueError):
                result.stdout_sha256(wrong)

    def test_binding_or_receipt_corruption(self):
        fields = {"tuple": 4, "approval": 68, "session": 132, "turn": 148, "run": 164, "attempt": 196,
                  "http-request": 200, "klm": 264, "klr": 328, "finish": 392, "input": 396, "output": 404,
                  "http-status": 412, "served-model": 416, "node": 439}
        for field, offset in fields.items():
            changed = self.kor[:offset] + bytes([self.kor[offset] ^ 1]) + self.kor[offset + 1:]
            with self.subTest(field=field), self.assertRaises(ValueError):
                decode_lookup(self.attempt, 12, self.attempt.pair, self.prefix + changed)
        with self.assertRaises(ValueError):
            decode_lookup(self.attempt, 12, self.attempt.pair, self.prefix + self.kor + b",")

    def test_noneligible_statuses_never_emit(self):
        for kind, payload, status in ((6, b"", "unknown"), (8, b"", "missing"),
                                      (13, self.prefix, "legacy-absent"), (14, self.prefix, "committed-ineligible")):
            with self.subTest(kind=kind):
                result = decode_lookup(self.attempt, kind, self.attempt.pair, payload)
                self.assertEqual(result.status, status)
                self.assertEqual(result.stdout, b"")
                with self.assertRaises(ValueError):
                    result.stdout_sha256(self.text + b"\n")
                with self.assertRaises(ValueError):
                    decode_lookup(self.attempt, kind, self.attempt.pair, payload + self.kor)

    def test_framing_and_output_bound(self):
        for kind, pair, payload in (
            (10, self.attempt.pair, self.prefix),
            (12, bytes(32), self.prefix + self.kor),
            (12, self.attempt.pair, self.prefix),
            (12, self.attempt.pair, b"\xff" * 4 + self.klr + self.kor),
            (12, self.attempt.pair, self.prefix + self.kor + bytes(66_117)),
            (12, self.attempt.pair, self.prefix[:68] + b"\xff" + self.prefix[69:] + self.kor),
        ):
            with self.subTest(kind=kind, length=len(payload)), self.assertRaises(ValueError):
                decode_lookup(self.attempt, kind, pair, payload)
        with self.assertRaises(ValueError):
            decode_lookup(replace(self.attempt, output_cap=3), 12, self.attempt.pair, self.prefix + self.kor)


if __name__ == "__main__":
    unittest.main()
