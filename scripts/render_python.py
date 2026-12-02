#!/usr/bin/env python3
"""Render three original six-second cartoons with Skia, without a browser."""

import argparse
import math
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

try:
    import skia
except ImportError:
    skia = None


STYLES = ("elastic-chase", "graphic-pop", "absurd-sitcom")
DURATION = 6


def ease(t, start, end):
    v = max(0, min(1, (t - start) / (end - start)))
    return v * v * (3 - 2 * v)


def color(value):
    return skia.ColorSetARGB(255, *[int(value[i:i + 2], 16) for i in (1, 3, 5)])


class Pen:
    def __init__(self, canvas, ink):
        self.c = canvas
        self.ink = ink

    def paint(self, fill, width=0):
        p = skia.Paint(Color=color(fill), AntiAlias=True)
        if width:
            p.setStyle(skia.Paint.kStroke_Style)
            p.setStrokeWidth(width)
            p.setStrokeCap(skia.Paint.kRound_Cap)
            p.setStrokeJoin(skia.Paint.kRound_Join)
        return p

    def shape(self, draw, fill, stroke=3):
        if fill:
            draw(self.paint(fill))
        if stroke:
            draw(self.paint(self.ink, stroke))

    def oval(self, x, y, rx, ry, fill, stroke=3):
        rect = skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry)
        self.shape(lambda p: self.c.drawOval(rect, p), fill, stroke)

    def rect(self, x, y, w, h, fill, radius=0, stroke=3):
        rect = skia.Rect.MakeXYWH(x, y, w, h)
        self.shape(lambda p: self.c.drawRoundRect(rect, radius, radius, p), fill, stroke)

    def path(self, commands, fill=None, stroke=3):
        path = skia.PathBuilder()
        for op, *points in commands:
            {"M": path.moveTo, "L": path.lineTo, "Q": path.quadTo,
             "C": path.cubicTo, "Z": path.close}[op](*points)
        geometry = path.detach()
        self.shape(lambda p: self.c.drawPath(geometry, p), fill, stroke)

    def line(self, x1, y1, x2, y2, fill=None, width=3):
        self.c.drawLine(x1, y1, x2, y2, self.paint(fill or self.ink, width))

    def star(self, x, y, radius, fill, rays=8):
        pts = []
        for i in range(rays * 2):
            a, r = i * math.pi / rays, radius * (1 if i % 2 == 0 else .46)
            pts.append(("M" if i == 0 else "L", x + math.cos(a) * r, y + math.sin(a) * r))
        self.path(pts + [("Z",)], fill, 2)


def ticket(p, x, y, angle=0):
    p.c.save()
    p.c.translate(x, y)
    p.c.rotate(angle)
    p.rect(-24, -15, 48, 30, "#FFF7D8", 3, 2)
    p.line(-11, -8, -11, 8, "#D26344", 2)
    p.line(-3, -5, 15, -5, "#D26344", 2)
    p.line(-3, 3, 10, 3, "#D26344", 2)
    p.c.restore()


def elastic(p, t):
    p.c.clear(color("#F6D8AC"))
    p.rect(0, 0, 360, 390, "#EBC58F", stroke=0)
    p.rect(26, 76, 308, 253, "#B78663", 110, 0)
    p.rect(38, 88, 284, 230, "#77A2AC", 100, 0)
    p.oval(246, 131, 30, 30, "#F9E8BA", 0)
    for x in (65, 180, 295):
        p.line(x, 130, x, 318, "#E8C38B", 7)
    p.line(38, 239, 322, 239, "#E8C38B", 7)
    p.rect(0, 358, 360, 32, "#CB8E5D", stroke=0)
    for y in (445, 520, 600):
        p.line(0, y, 360, y, "#E7C394", 2)
    p.oval(182, 485, 103, 16, "#DAB584", 0)
    jump = math.sin(math.pi * ease(t, 1, 3.2))
    x = 148 + 52 * ease(t, 1, 2.1) - 35 * ease(t, 3.5, 4.2)
    y = 456 - 110 * jump
    squash = .13 * math.sin(math.pi * ease(t, .5, 1)) * (1 - ease(t, 1, 1.2))
    p.c.save()
    p.c.translate(x, y)
    p.c.scale(1 + squash, 1 - squash)
    tail = 15 * math.sin(t * 4)
    p.path([("M", -33, -42), ("C", -107, -12, -117, -125 + tail, -90, -137 + tail),
            ("C", -91, -81, -61, -79, -25, -83), ("Z",)], "#DA9646", 4)
    p.line(-22, -15, -29 - 15 * jump, 12, width=12)
    p.line(19, -15, 31 + 13 * jump, 12, width=12)
    p.oval(-36 - 15 * jump, 18, 27, 12, "#AD683F", 4)
    p.oval(42 + 13 * jump, 18, 29, 12, "#AD683F", 4)
    p.path([("M", -23, -130), ("C", -58, -94, -61, -25, -23, -12),
            ("C", 26, 5, 54, -24, 34, -79), ("Q", 21, -116, 9, -136), ("Z",)], "#E7AB56", 4)
    p.path([("M", -27, -126), ("L", 6, -111), ("L", 27, -128), ("L", 41, -65),
            ("Q", 2, -46, -43, -65), ("Z",)], "#416878", 4)
    p.line(-29, -108, -57, -63 - jump * 42, "#E7AB56", 13)
    p.line(30, -107, 62, -140 - jump * 28, "#E7AB56", 13)
    p.oval(64, -146 - jump * 28, 13, 15, "#FFF1CC", 3)
    p.oval(-61, -62 - jump * 42, 13, 15, "#FFF1CC", 3)
    p.oval(-29, -197, 17, 28, "#E7AB56", 4)
    p.oval(13, -207, 16, 27, "#E7AB56", 4)
    p.oval(-29, -197, 8, 17, "#DB8F6C", 0)
    p.oval(13, -207, 7, 17, "#DB8F6C", 0)
    p.oval(-3, -167, 44, 50, "#E7AB56", 4)
    p.oval(23, -151, 36, 22, "#FFE3A5", 3)
    p.oval(53, -157, 11, 8, "#382A2D", 0)
    for ex in (-17, 7):
        p.oval(ex, -177, 12, 19, "#FFF9E8", 2)
        p.oval(ex + 4, -181 + 7 * ease(t, 4, 4.4), 4, 7, "#382A2D", 0)
    p.path([("M", 17, -137), ("Q", 32, -130, 39, -140)], stroke=2)
    if t > 3.2:
        ticket(p, 0, -221, -15)
    p.c.restore()
    if t <= 3.2:
        u = ease(t, 0, 3.2)
        ticket(p, 274 - 74 * u, 213 - 91 * math.sin(math.pi * u), 20 * math.sin(t * 5))
    if 3.2 < t < 3.6:
        p.star(x + 65, y - 220, 19, "#FFF6D4")


def graphic(p, t):
    p.c.clear(color("#FFEA93"))
    p.rect(0, 285, 360, 355, "#D9CBF0", stroke=0)
    for x, top, w in ((-15, 241, 78), (70, 198, 66), (145, 263, 66), (232, 181, 65), (307, 219, 70)):
        p.rect(x, top, w, 350, "#A99DD0", stroke=0)
        for y in range(top + 20, 480, 37):
            p.rect(x + 12, y, 12, 18, "#EFE6F5", stroke=0)
            p.rect(x + 38, y, 12, 18, "#EFE6F5", stroke=0)
    p.oval(278, 99, 41, 41, "#FF6777", 0)
    p.rect(0, 510, 360, 130, "#171521", stroke=0)
    for x in range(20, 360, 54):
        p.rect(x, 554, 26, 7, "#51D5EB", stroke=0)
    flight = ease(t, .7, 1.5) - ease(t, 2.3, 3.2)
    x, y = 154 + 53 * flight, 425 - 116 * flight
    if .9 < t < 2.6:
        for dy in (-30, 0, 30):
            p.line(24, y + dy + 60, x - 75, y + dy + 20, "#FF6777", 8)
    p.c.save()
    p.c.translate(x, y)
    p.c.rotate(-13 * flight)
    p.line(-22, 23, -28, 57, width=12)
    p.line(22, 23, 32, 57, width=12)
    p.rect(-48, 50, 40, 19, "#51D5EB", 9, 4)
    p.rect(17, 50, 40, 19, "#51D5EB", 9, 4)
    p.path([("M", -34, -49), ("L", 33, -49), ("L", 44, 26), ("L", -44, 26), ("Z",)], "#FF6777", 5)
    p.line(-32, -32, -62, -1, width=12)
    p.line(32, -34, 65, -52, width=12)
    p.oval(-63, 1, 14, 14, "#51D5EB", 4)
    p.oval(68, -55, 14, 14, "#51D5EB", 4)
    p.rect(-17, -11, 34, 15, "#171521", 3, 0)
    p.line(0, -143, 0, -167, width=5)
    p.oval(0, -172, 9, 9, "#FF6777", 3)
    p.rect(-64, -148, 128, 104, "#51D5EB", 28, 5)
    p.rect(-53, -134, 106, 77, "#FFF6D1", 19, 0)
    for ex in (-27, 27):
        p.oval(ex, -103, 19, 24, "#171521", 0)
        p.oval(ex + 4, -109, 7, 8, "#FFFFFF", 0)
    p.path([("M", -10, -72), ("Q", 0, -62, 10, -72)], stroke=3)
    p.c.restore()
    envx = 246 - 30 * ease(t, 3.2, 4)
    envy = 230 + 120 * ease(t, 3.2, 4)
    p.rect(envx - 26, envy - 18, 52, 36, "#FFFFFF", 2, 4)
    p.path([("M", envx - 24, envy - 16), ("L", envx, envy + 3), ("L", envx + 24, envy - 16)], stroke=3)
    if 1.4 < t < 1.9:
        p.star(285, 278, 34, "#FF6777")
    if t > 4:
        p.star(242, 275, 24 + 3 * math.sin(t * 4), "#FF6777", 4)


def absurd(p, t):
    p.c.clear(color("#F6D76C"))
    p.rect(0, 217, 360, 423, "#F17E73", stroke=0)
    for y in range(235, 570, 60):
        p.line(0, y, 360, y + 7, "#CF6764", 2)
        for x in range(22 + ((y // 60) % 2) * 30, 360, 75):
            p.line(x, y, x + 4, y + 60, "#CF6764", 2)
    for x in (72, 280):
        p.oval(x, 130, 48, 58, "#D99752", 4)
        p.oval(x, 130, 37, 47, "#83BEC3", 3)
        for dx, dy, r in ((-14, -12, 6), (12, 8, 10), (-8, 25, 4)):
            p.oval(x + dx, 130 + dy, r, r, "#CDE5D6", 0)
    p.rect(0, 486, 360, 154, "#8DBDA3", stroke=0)
    p.rect(0, 484, 360, 17, "#E9F0C5", stroke=4)
    p.c.save()
    p.c.translate(155, 449)
    p.oval(-40, -48, 65, 74, "#E1A97A", 4)
    spiral = []
    for i in range(65):
        a = i / 64 * math.pi * 4.5
        r = 52 * (1 - i / 70)
        spiral.append(("M" if i == 0 else "L", -40 + math.cos(a) * r, -48 + math.sin(a) * r))
    p.path(spiral, stroke=4)
    p.path([("M", -67, 10), ("C", -18, 16, -10, -45, 14, -73),
            ("C", 32, -89, 73, -72, 76, -42), ("Q", 74, -9, 98, 11),
            ("Q", 57, 42, -67, 25), ("Z",)], "#88D6AB", 4)
    p.rect(13, -32, 54, 47, "#FCF5D6", 10, 3)
    surprised = ease(t, 2.1, 2.4)
    for ex, ey in ((12, -107), (53, -111)):
        p.line(ex + 3, -56, ex, ey + 11, "#244B51", 12)
        p.line(ex + 3, -56, ex, ey + 11, "#88D6AB", 7)
        p.oval(ex, ey, 18, 20 + 6 * surprised, "#FFF9DD", 3)
        p.oval(ex + 5, ey + 3, 5, 8, "#244B51", 0)
        if t < 2.1:
            p.line(ex - 15, ey - 7, ex + 15, ey - 7, width=3)
    p.oval(40, -51, 8 + 2 * surprised, 3 + 10 * surprised, "#244B51", 0)
    p.c.restore()
    p.path([("M", 216, 467), ("Q", 217, 520, 275, 520), ("Q", 326, 520, 331, 467), ("Z",)], "#6A91A0", 4)
    p.oval(274, 467, 58, 16, "#DAD28B", 4)
    p.line(215, 475, 201, 475, width=7)
    p.line(333, 475, 344, 475, width=7)
    drop = ease(t, .6, 2.1)
    if t < 2.1:
        p.rect(269, 302 + drop * 150, 10, 10, "#FFFFFF", 1, 2)
    if t >= 2.1:
        for i, (dx, r) in enumerate(((-25, 20), (9, 29), (31, 17))):
            rise = ease(t, 2.1, 3.3) * (70 + i * 19)
            p.oval(270 + dx, 459 - rise, r, r * 1.15, "#D6E6A3", 3)
            p.oval(264 + dx, 453 - rise, r * .22, r * .32, "#FAF9CC", 0)
    if t > 3.5:
        p.path([("M", 234, 322), ("Q", 219, 345, 231, 350), ("Q", 244, 349, 234, 322), ("Z",)], "#7FCAD3", 2)


def render_frame(style, t, width=360, height=640):
    """Return an opaque Skia Image. Calls are independent of order/history."""
    if skia is None:
        raise RuntimeError("skia-python이 없습니다. 프로젝트 .venv에서 requirements-python.txt를 설치하세요.")
    if style not in STYLES:
        raise ValueError("지원하지 않는 스타일: " + style)
    if not math.isfinite(t) or not 0 <= t <= DURATION:
        raise ValueError("프레임 시각은 0~6초여야 합니다.")
    info = skia.ImageInfo.Make(width, height, skia.kRGBA_8888_ColorType, skia.kPremul_AlphaType)
    surface = skia.Surface.MakeRaster(info)
    canvas = surface.getCanvas()
    canvas.scale(width / 360, height / 640)
    ink = {"elastic-chase": "#382A2D", "graphic-pop": "#171521", "absurd-sitcom": "#244B51"}[style]
    {"elastic-chase": elastic, "graphic-pop": graphic, "absurd-sitcom": absurd}[style](Pen(canvas, ink), t)
    return surface.makeImageSnapshot()


def rgba(image):
    return image.toarray(colorType=skia.kRGBA_8888_ColorType).tobytes()


def encode_video(args, width, height):
    executable = shutil.which(args.ffmpeg)
    if not executable:
        raise RuntimeError("ffmpeg 실행 파일을 찾을 수 없습니다: " + args.ffmpeg)
    handle, filename = tempfile.mkstemp(suffix=".mp4", prefix=".render-", dir=args.out.parent)
    os.close(handle)
    command = [executable, "-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo",
               "-pixel_format", "rgba", "-video_size", f"{width}x{height}", "-framerate", str(args.fps),
               "-i", "pipe:0", "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
               "-pix_fmt", "yuv420p", "-movflags", "+faststart", filename]
    try:
        with tempfile.TemporaryFile() as errors:
            process = subprocess.Popen(command, stdin=subprocess.PIPE, stderr=errors)
            try:
                for frame in range(DURATION * args.fps):
                    process.stdin.write(rgba(render_frame(args.style, frame / args.fps, width, height)))
                process.stdin.close()
                code = process.wait()
            except (BrokenPipeError, OSError):
                try:
                    process.stdin.close()
                except BrokenPipeError:
                    pass
                code = process.wait()
            except BaseException:
                process.kill()
                process.wait()
                raise
            if code:
                errors.seek(0)
                detail = errors.read().decode("utf-8", "replace").strip()
                raise RuntimeError("ffmpeg 렌더 실패: " + (detail[-1800:] or str(code)))
        os.replace(filename, args.out)
    finally:
        Path(filename).unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=("still", "video"))
    parser.add_argument("--style", choices=STYLES, default=STYLES[0])
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--size", default="360x640", help="9:16 크기, 예: 360x640 또는 1080x1920")
    parser.add_argument("--at", type=float, default=4.5, help="PNG의 시각, 0~6초")
    parser.add_argument("--fps", type=int, default=24)
    parser.add_argument("--ffmpeg", default="ffmpeg")
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()
    try:
        width, height = (int(v) for v in args.size.lower().split("x"))
        if width < 2 or height < 2 or width % 2 or height % 2 or width * 16 != height * 9:
            raise ValueError("--size는 짝수 크기의 9:16 화면이어야 합니다.")
        if width * height > 3840 * 2160:
            raise ValueError("이 예제의 최대 프레임 면적은 4K입니다.")
        if not 1 <= args.fps <= 60:
            raise ValueError("--fps는 1~60 사이 정수여야 합니다.")
        if args.out.suffix.lower() != (".png" if args.mode == "still" else ".mp4"):
            raise ValueError("still 출력은 .png, video 출력은 .mp4를 사용하세요.")
        if args.out.exists() and not args.overwrite:
            raise ValueError("출력 파일이 이미 있습니다. 교체하려면 --overwrite를 사용하세요.")
        if skia is None:
            raise RuntimeError("skia-python이 없습니다. 프로젝트 .venv에서 requirements-python.txt를 설치하세요.")
        args.out.parent.mkdir(parents=True, exist_ok=True)
        if args.mode == "still":
            render_frame(args.style, args.at, width, height).save(str(args.out))
        else:
            encode_video(args, width, height)
        print(f"완료: {args.out.resolve()} (Skia {skia.__version__}, {width}x{height})")
    except (ValueError, RuntimeError, OSError) as exc:
        print("오류: " + str(exc), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
