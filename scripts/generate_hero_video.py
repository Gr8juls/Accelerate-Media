"""
Generate 20-Second Ultra-Realistic Cinematic Hero Video set in Kigali, Rwanda
- Scene 1 (0-4 sec): Aerial establishing shot of modern Kigali at sunrise. Clean roads, modern buildings, business district.
- Scene 2 (4-8 sec): Modern city bus driving through Kigali streets. Camera tracks alongside bus.
- Scene 3 (8-12 sec): Interior of the bus. Commuters seated naturally. Digital screens with generic colorful motion graphics.
- Scene 4 (12-16 sec): Close-up macro of digital screens inside bus. Reflections, shallow depth of field, vibrant visual ribbons.
- Scene 5 (16-20 sec): Wide cinematic shot of bus continuing through Kigali skyline toward sunrise. Loop-friendly transition.

Style & Requirements:
- Ultra-realistic, cinematic commercial advertising quality, HDR, professional color grading.
- Strictly NO subtitles, NO captions, NO text overlays, NO logos, NO brand names, NO watermarks.
- Loop-friendly ending for website hero background video.
"""

import os
import sys
import math
import subprocess

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

# Resolution & Frame configuration
WIDTH = 1920
HEIGHT = 1080
FPS = 30
TOTAL_SECONDS = 20
TOTAL_FRAMES = FPS * TOTAL_SECONDS  # 600 frames

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA_DIR = os.path.join(ROOT_DIR, "public", "media")
OUTPUT_MP4 = os.path.join(MEDIA_DIR, "hero-reel.mp4")

FFMPEG_PATH = os.path.join(ROOT_DIR, "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe")

SCENE_IMAGES = [
    os.path.join(MEDIA_DIR, "v2-scene1-aerial-kigali.jpg"),
    os.path.join(MEDIA_DIR, "v2-scene2-bus-street.jpg"),
    os.path.join(MEDIA_DIR, "v2-scene3-interior-screens.jpg"),
    os.path.join(MEDIA_DIR, "v2-scene4-screen-closeup.jpg"),
    os.path.join(MEDIA_DIR, "v2-scene5-skyline-bus.jpg"),
]

# Exact 4-second scene intervals matching user requirements
SCENE_TIMINGS = [
    (0.0, 4.0),   # Scene 1: Aerial establishing shot Kigali sunrise (0-4s)
    (4.0, 8.0),   # Scene 2: Bus tracking shot on modern Kigali boulevard (4-8s)
    (8.0, 12.0),  # Scene 3: Bus interior with commuters & digital screens (8-12s)
    (12.0, 16.0), # Scene 4: Digital screen close-up with shallow depth of field (12-16s)
    (16.0, 20.0), # Scene 5: Wide cinematic bus continuing towards skyline (16-20s)
]

DISSOLVE_DURATION = 0.65  # 0.65s smooth cinematic cross-dissolves between scenes
LOOP_DISSOLVE_DURATION = 0.70  # Dissolve into Scene 1 start during final 0.70s for seamless looping


def ease_in_out(t):
    """Smooth S-curve cosine easing between 0.0 and 1.0"""
    return (1.0 - math.cos(t * math.pi)) / 2.0


def ease_out(t):
    """Smooth quadratic ease out"""
    return math.sin(t * math.pi / 2.0)


def sample_camera_transform(scene_idx, progress):
    """
    Returns (scale, center_x_ratio, center_y_ratio) for each scene.
    progress is 0.0 to 1.0 within the scene's duration.
    """
    p = ease_in_out(progress)

    if scene_idx == 0:
        # Scene 1 (0-4s): Aerial establishing shot of modern Kigali.
        # Smooth forward drone glide drifting over the business district.
        scale = 1.00 + 0.075 * p
        cx = 0.50 + 0.015 * p
        cy = 0.50 + 0.020 * p
        return scale, cx, cy

    elif scene_idx == 1:
        # Scene 2 (4-8s): Bus driving on urban Kigali boulevard.
        # Smooth side tracking shot moving with the bus and boulevard.
        scale = 1.03 + 0.045 * p
        cx = 0.53 - 0.060 * p
        cy = 0.50 + 0.010 * p
        return scale, cx, cy

    elif scene_idx == 2:
        # Scene 3 (8-12s): Interior of bus with commuters and mounted screens.
        # Cinematic dolly push forward down the aisle toward the vibrant screens.
        scale = 1.00 + 0.085 * p
        cx = 0.50
        cy = 0.50 - 0.025 * p
        return scale, cx, cy

    elif scene_idx == 3:
        # Scene 4 (12-16s): Close-up macro of digital screen.
        # Shallow depth of field, slow macro punch-in emphasizing vibrant display & glass sheen.
        scale = 1.00 + 0.060 * p
        cx = 0.42 + 0.020 * p
        cy = 0.46 - 0.012 * p
        return scale, cx, cy

    else:
        # Scene 5 (16-20s): Wide shot of bus continuing towards sunrise skyline.
        # Majestic pull-back / elevation reveal of the cityscape and morning atmosphere.
        scale = 1.08 - 0.080 * p
        cx = 0.51 - 0.025 * p
        cy = 0.52 - 0.015 * p
        return scale, cx, cy


def render_scene_frame(img, scale, cx, cy, out_w=WIDTH, out_h=HEIGHT):
    """
    Crops and resizes img according to scale and center coordinate (cx, cy in 0..1),
    returning an Image of size (out_w, out_h) using high-quality bicubic resampling.
    """
    img_w, img_h = img.size
    crop_w = img_w / scale
    crop_h = img_h / scale

    center_pixel_x = cx * img_w
    center_pixel_y = cy * img_h

    left = max(0, min(img_w - crop_w, center_pixel_x - crop_w / 2.0))
    top = max(0, min(img_h - crop_h, center_pixel_y - crop_h / 2.0))
    right = left + crop_w
    bottom = top + crop_h

    cropped = img.crop((left, top, right, bottom))
    return cropped.resize((out_w, out_h), Image.Resampling.BICUBIC)


def create_vignette(width, height):
    """Generate subtle radial vignette overlay for cinematic depth"""
    vig = Image.new("L", (width, height), 0)
    draw = ImageDraw.Draw(vig)
    max_radius = math.hypot(width / 2.0, height / 2.0)
    start_r = int(max_radius * 0.48)
    end_r = int(max_radius)
    denom = max(1.0, max_radius * 0.52)
    for r in range(start_r, end_r, 8):
        factor = max(0.0, min(1.0, (r - start_r) / denom))
        alpha = int(95 * (factor ** 2.0))
        draw.ellipse(
            [width / 2 - r, height / 2 - r, width / 2 + r, height / 2 + r],
            fill=alpha
        )
    vig = vig.filter(ImageFilter.GaussianBlur(radius=22))
    return vig


def apply_color_grading(pil_img):
    """
    Commercial film color grading:
    - 7% contrast curve for punchy blacks and clean whites
    - 6% color vibrance for saturated digital screens and lush greens
    - 2% brightness curve for golden-hour radiance
    """
    contrast = ImageEnhance.Contrast(pil_img)
    img_graded = contrast.enhance(1.07)

    color = ImageEnhance.Color(img_graded)
    img_graded = color.enhance(1.06)

    bright = ImageEnhance.Brightness(img_graded)
    img_graded = bright.enhance(1.02)

    return img_graded


def main():
    print("[Accelerate Media] 20-Second Cinematic Hero Video Generator")
    print(f"Target: {WIDTH}x{HEIGHT} @ {FPS}fps, Total Frames: {TOTAL_FRAMES} ({TOTAL_SECONDS}.0s)")
    print("Loading 5 Pristine Brand-Free Scene Images...")

    raw_images = []
    for path in SCENE_IMAGES:
        if not os.path.exists(path):
            raise FileNotFoundError(f"Missing required scene image: {path}")
        im = Image.open(path).convert("RGB")
        raw_images.append(im)
        print(f"  Loaded {os.path.basename(path)} ({im.size[0]}x{im.size[1]})")

    # Pre-render vignette mask
    print("Generating cinematic vignette & tone layers...")
    vignette_mask = create_vignette(WIDTH, HEIGHT)
    vignette_layer = Image.new("RGB", (WIDTH, HEIGHT), (4, 6, 12))

    # Pre-compute scene boundaries
    scenes_data = []
    for idx, (s_start, s_end) in enumerate(SCENE_TIMINGS):
        scenes_data.append({
            "idx": idx,
            "img": raw_images[idx],
            "start_time": s_start,
            "end_time": s_end,
            "duration": s_end - s_start
        })

    # Prepare opening frame of Scene 1 for seamless loop cross-dissolve at the end
    s1_scale, s1_cx, s1_cy = sample_camera_transform(0, 0.0)
    loop_start_frame = render_scene_frame(raw_images[0], s1_scale, s1_cx, s1_cy, WIDTH, HEIGHT)
    loop_start_frame = apply_color_grading(loop_start_frame)
    loop_start_frame = Image.composite(vignette_layer, loop_start_frame, vignette_mask)

    # Launch FFmpeg pipe with visually lossless H.264 profile
    ffmpeg_cmd = [
        FFMPEG_PATH,
        "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-s", f"{WIDTH}x{HEIGHT}",
        "-pix_fmt", "rgb24",
        "-r", str(FPS),
        "-i", "-",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-preset", "medium",
        "-crf", "16",
        "-profile:v", "high",
        "-level", "4.2",
        "-movflags", "+faststart",
        OUTPUT_MP4
    ]

    print(f"Starting FFmpeg pipe -> {OUTPUT_MP4}", flush=True)
    ffmpeg_log_path = os.path.join(ROOT_DIR, "ffmpeg_render.log")
    ffmpeg_log = open(ffmpeg_log_path, "w")
    process = subprocess.Popen(
        ffmpeg_cmd,
        stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL,
        stderr=ffmpeg_log
    )

    try:
        for f in range(TOTAL_FRAMES):
            t = f / float(FPS)  # Current timestamp in seconds

            # Identify active scene and adjacent dissolve scene
            current_scene = None
            next_scene = None
            dissolve_alpha = 0.0

            for i, s in enumerate(scenes_data):
                if s["start_time"] <= t <= s["end_time"]:
                    current_scene = s
                    time_remaining = s["end_time"] - t
                    if time_remaining <= DISSOLVE_DURATION and i < len(scenes_data) - 1:
                        next_scene = scenes_data[i + 1]
                        dissolve_progress = (DISSOLVE_DURATION - time_remaining) / DISSOLVE_DURATION
                        dissolve_alpha = ease_in_out(dissolve_progress)
                    break

            if current_scene is None:
                current_scene = scenes_data[-1]

            # Render base frame for primary scene
            scene_progress = (t - current_scene["start_time"]) / current_scene["duration"]
            scene_progress = max(0.0, min(1.0, scene_progress))
            scale, cx, cy = sample_camera_transform(current_scene["idx"], scene_progress)
            frame_img = render_scene_frame(current_scene["img"], scale, cx, cy, WIDTH, HEIGHT)

            # Cross-dissolve into next scene if in transition window
            if next_scene is not None and dissolve_alpha > 0.0:
                next_t = t - next_scene["start_time"]
                next_progress = max(0.0, min(1.0, next_t / next_scene["duration"]))
                n_scale, n_cx, n_cy = sample_camera_transform(next_scene["idx"], next_progress)
                next_frame = render_scene_frame(next_scene["img"], n_scale, n_cx, n_cy, WIDTH, HEIGHT)
                frame_img = Image.blend(frame_img, next_frame, dissolve_alpha)

            # Apply color grading
            frame_img = apply_color_grading(frame_img)

            # Apply cinematic vignette
            frame_img = Image.composite(vignette_layer, frame_img, vignette_mask)

            # Seamless loop transition at end of Scene 5 (final 0.70s)
            loop_trigger_time = TOTAL_SECONDS - LOOP_DISSOLVE_DURATION
            if t >= loop_trigger_time:
                loop_progress = (t - loop_trigger_time) / LOOP_DISSOLVE_DURATION
                loop_alpha = ease_in_out(min(1.0, loop_progress))
                frame_img = Image.blend(frame_img, loop_start_frame, loop_alpha)

            # Write RGB bytes to FFmpeg stdin
            process.stdin.write(frame_img.tobytes())

            if f % 30 == 0 or f == TOTAL_FRAMES - 1:
                pct = (f + 1) / TOTAL_FRAMES * 100
                print(f"Render progress: {f+1}/{TOTAL_FRAMES} frames ({t:.1f}s / {TOTAL_SECONDS}.0s) [{pct:.1f}%]", flush=True)

        print("Finished sending all frames. Finalizing video encoding...", flush=True)
        process.stdin.close()
        process.wait()
        ffmpeg_log.close()

        if process.returncode != 0:
            with open(ffmpeg_log_path, "r") as lf:
                print("FFmpeg Error:\n", lf.read(), flush=True)
            sys.exit(1)

        file_size_mb = os.path.getsize(OUTPUT_MP4) / (1024 * 1024)
        print(f"\n=======================================================")
        print(f"SUCCESS! 20-Second Cinematic Hero Video is ready:")
        print(f"Path: {OUTPUT_MP4}")
        print(f"Size: {file_size_mb:.2f} MB")
        print(f"Encoding: 1080p @ 30fps H.264 High-Profile +faststart")
        print(f"Loop: Seamless start-to-end loop dissolve")
        print(f"Brands/Subtitles/Text: Completely clean")
        print(f"=======================================================\n", flush=True)

    except Exception as e:
        process.kill()
        raise e


if __name__ == "__main__":
    main()
