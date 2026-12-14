"""Optimize service/project images for the public site (high-quality WebP + JPEG)."""
from pathlib import Path
from PIL import Image

ASSETS = Path(
    r"C:\Users\Yash\.cursor\projects\c-Users-Yash-Desktop-Yash-BluePeak-Studio-Website\assets"
)
OUT = Path(__file__).resolve().parents[1] / "public" / "images"
HOME = OUT / "services"
PAGE = OUT / "services-page"
PROJECTS = OUT / "projects"
for d in (HOME, PAGE, PROJECTS):
    d.mkdir(parents=True, exist_ok=True)


def save_pair(src: Path, dest_stem: Path, max_w: int | None = None):
    im = Image.open(src).convert("RGB")
    if max_w and im.width > max_w:
        ratio = max_w / im.width
        im = im.resize((max_w, int(im.height * ratio)), Image.Resampling.LANCZOS)
    # Near-lossless: no chroma subsampling, high quality, optimized Huffman tables
    jpg = dest_stem.with_suffix(".jpg")
    webp = dest_stem.with_suffix(".webp")
    im.save(jpg, format="JPEG", quality=95, optimize=True, progressive=True, subsampling=0)
    im.save(webp, format="WEBP", quality=95, method=6)
    print(f"{src.name[:40]:40} -> {jpg.name} ({jpg.stat().st_size // 1024}kb) / {webp.name} ({webp.stat().st_size // 1024}kb) {im.size}")


# Homepage vertical cards (design order)
home_map = [
    ("Gemini_Generated_Image_uwlm9auwlm9auwlm__4_-c267702e-6691-4881-8788-8e1e325bad1c.jpg", "web-platforms"),
    ("Gemini_Generated_Image_uwlm9auwlm9auwlm__3_-ddbe7ac5-373a-41c9-b2c8-7f3bb1d6b27d.jpg", "custom-software"),
    ("Gemini_Generated_Image_uwlm9auwlm9auwlm__2_-580f6b63-2614-4145-8989-8e48d3ea2ace.jpg", "ai-automations"),
    ("Gemini_Generated_Image_uwlm9auwlm9auwlm__1_-ba4f6e66-1f07-4bd7-89f0-aed55dcf59c7.jpg", "uiux-systems"),
    ("Gemini_Generated_Image_uwlm9auwlm9auwlm-df1700cd-1cf8-482c-8794-9f7ceb107aac.jpg", "ecommerce"),
]

# Services page wide strip backgrounds
page_map = [
    ("Gemini_Generated_Image_az435raz435raz43-e166ef38-4888-4860-83e1-81aa9d6a1121.jpg", "web-platforms"),
    ("Gemini_Generated_Image_az435raz435raz43__1_-ad4916f7-b382-4c06-9569-10b63160a537.jpg", "custom-software"),
    ("Gemini_Generated_Image_az435raz435raz43__2_-b518d1d1-b442-4fae-8b21-2cd548459271.jpg", "ai-automations"),
    ("Gemini_Generated_Image_az435raz435raz43__3_-18dfc505-b7a1-442f-a917-1bb0e7983426.jpg", "uiux-systems"),
    ("Gemini_Generated_Image_az435raz435raz43__4_-1198d95a-56e1-4b7f-9af2-60659a45d523.jpg", "ecommerce"),
]

for src_name, stem in home_map:
    save_pair(ASSETS / src_name, HOME / stem, max_w=900)

for src_name, stem in page_map:
    save_pair(ASSETS / src_name, PAGE / stem, max_w=1600)

save_pair(ASSETS / "image-27ed169f-3b70-412c-a366-c405af8a76cd.jpg", PROJECTS / "boho-batua", max_w=1400)
print("done")
