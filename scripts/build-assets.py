"""
Asset pipeline for "More than wine" editorial site.

Reads the original photo/video archive in the project root (read-only) and writes
web-optimised derivatives into public/assets/. Originals are never modified.

Usage:
    python scripts/build-assets.py

Requires: Pillow, pillow-heif, imageio-ffmpeg
"""

from __future__ import annotations

import os
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

try:
    import pillow_heif

    pillow_heif.register_heif_opener()
except Exception as exc:  # pragma: no cover
    print("pillow-heif is required to read the HEIC originals:", exc)
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
SRC_PHOTOS = ROOT / "Ảnh"
SRC_VIDEO = ROOT / "Video" / "20261216_201353.mp4"
OUT_IMG = ROOT / "public" / "assets" / "img"
OUT_VIDEO = ROOT / "public" / "assets" / "video"

# name -> (source file, crop fractions (l, t, r, b), output widths, webp quality)
# Crop fractions are relative to the EXIF-upright image.
SPECS = {
    # --- Hero ---
    "hero-vine": ("20231021_162046.jpg", (0.0, 0.0, 1.0, 1.0), [800, 1400, 2000], 82),
    # --- Homepage advertisement banner (supplied promo graphic, qc.jpg) ---
    "home-ad-qc": ("qc.jpg", (0.0, 0.0, 1.0, 1.0), [728], 90),
    "hero-grape-left": ("20231021_165121.jpg", (0.0, 0.1286, 1.0, 0.8321), [520, 820], 80),
    "hero-grape-right": ("20231021_165138.jpg", (0.0, 0.2143, 1.0, 0.9179), [520, 820], 80),
    # --- 01 Place ---
    "story-canopy": ("20231021_162718.jpg", (0.0, 0.0, 1.0, 1.0), [800, 1600], 82),
    "story-basket": ("20231021_164122.jpg", (0.0, 0.1429, 1.0, 0.8464), [480, 760], 80),
    # --- 02 Perspective ---
    "packaging": ("486792147_649074524547142_6758465885361094150_n.jpg", (0.0, 0.0, 1.0, 1.0), [590], 90),
    # --- 03 Craft ---
    "stage-preparation": ("IMG_20261223_175800.jpg", (0.09, 0.0, 0.84, 1.0), [640, 1100], 82),
    "stage-fermentation": ("IMG_4712.HEIC", (0.0, 0.0, 1.0, 1.0), [640, 1100], 82),
    "stage-steeping": ("IMG_4718.HEIC", (0.0, 0.3571, 1.0, 0.9193), [640, 1100], 82),
    "stage-blending": ("IMG_4719.HEIC", (0.0, 0.2571, 1.0, 0.8193), [640, 1100], 82),
    # --- 04 After dark ---
    "afterdark-band": ("20261216_201347.jpg", (0.0, 0.0761, 1.0, 0.9137), [1200, 2000], 82),
    "anatomy-cocktail": ("20261216_201854.jpg", (0.0, 0.3129, 1.0, 0.735), [700, 1200], 82),
    # --- Closing ---
    "closing-banner": ("20231021_162050.jpg", (0.0, 0.0761, 1.0, 0.6954), [1400, 2400], 82),
}


def build_images() -> None:
    OUT_IMG.mkdir(parents=True, exist_ok=True)
    for name, (filename, crop, widths, quality) in SPECS.items():
        src = SRC_PHOTOS / filename
        if not src.exists():
            print(f"  !! missing source: {src}")
            continue
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        w, h = im.size
        l, t, r, b = crop
        box = (round(l * w), round(t * h), round(r * w), round(b * h))
        cropped = im.crop(box)
        for target_w in widths:
            if target_w >= cropped.width:
                out = cropped
                suffix_w = cropped.width
            else:
                out_h = round(cropped.height * target_w / cropped.width)
                out = cropped.resize((target_w, out_h), Image.Resampling.LANCZOS)
                suffix_w = target_w
            dest = OUT_IMG / f"{name}-{suffix_w}.webp"
            out.save(dest, "WEBP", quality=quality, method=6)
            print(f"  {dest.relative_to(ROOT)}  {out.size}  {dest.stat().st_size / 1024:.0f} KB")


def ffmpeg_exe() -> str:
    try:
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception as exc:  # pragma: no cover
        print("imageio-ffmpeg is required to transcode the video:", exc)
        sys.exit(1)


def build_video() -> None:
    if not SRC_VIDEO.exists():
        print(f"  !! missing source video: {SRC_VIDEO}")
        return
    OUT_VIDEO.mkdir(parents=True, exist_ok=True)
    ff = ffmpeg_exe()

    # Portrait clip (1920x1080 with a -90° display matrix) -> upright 1080x1920 H.264.
    # Audio is stripped: the site never auto-plays sound.
    out_mp4 = OUT_VIDEO / "ha-den-bar-loop.mp4"
    cmd = [
        ff, "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(SRC_VIDEO),
        "-an",
        "-vf", "scale=1080:1920:flags=lanczos,format=yuv420p",
        "-c:v", "libx264", "-preset", "slow", "-crf", "22",
        "-profile:v", "high", "-level", "4.1",
        "-movflags", "+faststart",
        "-r", "30",
        str(out_mp4),
    ]
    subprocess.run(cmd, check=True)
    print(f"  {out_mp4.relative_to(ROOT)}  {out_mp4.stat().st_size / 1024:.0f} KB")

    # Poster frame (t ≈ 1.4 s) -> WebP at two widths.
    with tempfile.TemporaryDirectory() as td:
        poster_jpg = Path(td) / "poster.jpg"
        subprocess.run(
            [ff, "-y", "-hide_banner", "-loglevel", "error", "-ss", "1.4",
             "-i", str(SRC_VIDEO), "-frames:v", "1", "-q:v", "2", str(poster_jpg)],
            check=True,
        )
        poster = Image.open(poster_jpg).convert("RGB")
        for target_w, q in ((540, 78), (1080, 80)):
            out = poster if poster.width == target_w else poster.resize(
                (target_w, round(poster.height * target_w / poster.width)),
                Image.Resampling.LANCZOS,
            )
            dest = OUT_IMG / f"bar-video-poster-{target_w}.webp"
            out.save(dest, "WEBP", quality=q, method=6)
            print(f"  {dest.relative_to(ROOT)}  {out.size}  {dest.stat().st_size / 1024:.0f} KB")


def build_workshop_video() -> None:
    """Workshop film for the "In the making" block (supplied .mov, 1080p HEVC + AAC)."""
    sources = sorted((ROOT / "Video").glob("*.mov"))
    if not sources:
        print("  !! no workshop .mov found in Video/")
        return
    src = sources[0]
    ff = ffmpeg_exe()
    out_mp4 = OUT_VIDEO / "workshop-process.mp4"
    subprocess.run(
        [
            ff, "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(src),
            "-vf", "scale=1280:720:flags=lanczos,format=yuv420p",
            "-c:v", "libx264", "-preset", "medium", "-crf", "24",
            "-profile:v", "high", "-level", "4.0",
            "-c:a", "aac", "-b:a", "128k", "-ac", "2",
            "-movflags", "+faststart", "-r", "30",
            str(out_mp4),
        ],
        check=True,
    )
    print(f"  {out_mp4.relative_to(ROOT)}  {out_mp4.stat().st_size / 1024 / 1024:.1f} MB")

    # Poster frame at 10 s -> WebP at two widths.
    with tempfile.TemporaryDirectory() as td:
        poster_jpg = Path(td) / "wposter.jpg"
        subprocess.run(
            [ff, "-y", "-hide_banner", "-loglevel", "error", "-ss", "10",
             "-i", str(src), "-frames:v", "1", "-q:v", "2", str(poster_jpg)],
            check=True,
        )
        poster = Image.open(poster_jpg).convert("RGB")
        for target_w, q in ((640, 80), (1280, 82)):
            out = poster.resize(
                (target_w, round(poster.height * target_w / poster.width)),
                Image.Resampling.LANCZOS,
            )
            dest = OUT_IMG / f"workshop-video-poster-{target_w}.webp"
            out.save(dest, "WEBP", quality=q, method=6)
            print(f"  {dest.relative_to(ROOT)}  {out.size}  {dest.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    print("Building images…")
    build_images()
    print("Building video…")
    build_video()
    build_workshop_video()
    print("Done.")
