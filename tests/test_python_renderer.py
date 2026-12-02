"""Observable renderer contracts; uses the optional Python render environment."""
import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("cartoon_renderer", ROOT / "scripts/render_python.py")
renderer = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(renderer)


@unittest.skipIf(renderer.skia is None, "Install requirements-python.txt in a project virtualenv")
class RenderContracts(unittest.TestCase):
    def test_catalog_python_support_matches_renderer(self):
        catalog = json.loads((ROOT / "styles/catalog.json").read_text())
        self.assertEqual(set(renderer.STYLES), {s["id"] for s in catalog["styles"] if s["python_sample"]})

    def test_independent_seek_and_real_motion(self):
        for style in renderer.STYLES:
            with self.subTest(style=style):
                later = renderer.rgba(renderer.render_frame(style, 5, 180, 320))
                earlier = renderer.rgba(renderer.render_frame(style, 1, 180, 320))
                self.assertEqual(later, renderer.rgba(renderer.render_frame(style, 5, 180, 320)))
                self.assertNotEqual(later, earlier)
                self.assertEqual(len(later), 180 * 320 * 4)
                self.assertEqual(set(later[3::4]), {255})

    def test_invalid_time_is_rejected(self):
        for t in (-1, 7, float("nan"), float("inf")):
            with self.subTest(t=t), self.assertRaises(ValueError):
                renderer.render_frame("graphic-pop", t)

    def cli(self, *args):
        return subprocess.run([sys.executable, str(ROOT / "scripts/render_python.py"), *map(str, args)],
                              capture_output=True, text=True)

    def test_existing_output_survives_failure(self):
        with tempfile.TemporaryDirectory() as tmp:
            output = Path(tmp) / "기존 영상.mp4"
            original = b"existing content"
            output.write_bytes(original)
            for flags in ([], ["--overwrite", "--ffmpeg", str(Path(tmp) / "missing-ffmpeg")]):
                result = self.cli("video", "--out", output, *flags)
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(output.read_bytes(), original)
            fake = Path(tmp) / "failed-encoder"
            fake.write_text("#!/bin/sh\nexit 37\n")
            fake.chmod(0o755)
            result = self.cli("video", "--out", output, "--overwrite", "--ffmpeg", fake)
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual(output.read_bytes(), original)
            self.assertEqual(list(Path(tmp).glob(".render-*")), [])

    @unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"), "FFmpeg and ffprobe required")
    def test_cli_emits_playable_video(self):
        with tempfile.TemporaryDirectory() as tmp:
            output = Path(tmp) / "small.mp4"
            result = self.cli("video", "--style", "graphic-pop", "--size", "180x320", "--fps", 6,
                              "--out", output)
            self.assertEqual(result.returncode, 0, result.stderr)
            probe = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-show_streams",
                                    "-show_format", "-of", "json", str(output)],
                                   check=True, capture_output=True, text=True)
            media = json.loads(probe.stdout)
            self.assertEqual(len(media["streams"]), 1)
            stream = media["streams"][0]
            self.assertEqual((stream["codec_name"], stream["width"], stream["height"]), ("h264", 180, 320))
            self.assertEqual(int(stream["nb_read_frames"]), 36)
            self.assertAlmostEqual(float(media["format"]["duration"]), 6, places=2)


if __name__ == "__main__":
    unittest.main()
