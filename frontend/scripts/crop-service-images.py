from pathlib import Path
from PIL import Image

src = Path(
    r"C:\Users\Yash\.cursor\projects\c-Users-Yash-Desktop-Yash-BluePeak-Studio-Website\assets\image-00d7dd25-1f6f-4b30-b4ed-00f94d19db19.png"
)
out = Path(__file__).resolve().parents[1] / "public" / "images" / "services"
out.mkdir(parents=True, exist_ok=True)

im = Image.open(src)
W, H = im.size

frame_top = int(H * 0.205)
frame_bottom = int(H * 0.968)
left_pad = int(W * 0.038)
right_pad = int(W * 0.038)
usable = W - left_pad - right_pad
gap = int(W * 0.0115)
card_w = (usable - 4 * gap) // 5

names = [
    "web-platforms",
    "custom-software",
    "ai-automations",
    "uiux-systems",
    "cloud-scaling",
]

for i, name in enumerate(names):
    x0 = left_pad + i * (card_w + gap) + 2
    x1 = left_pad + i * (card_w + gap) + card_w - 2
    crop = im.crop((x0, frame_top + 1, x1, frame_bottom - 1))
    # Upscale for sharper display when used as full card art
    crop = crop.resize((crop.width * 3, crop.height * 3), Image.Resampling.LANCZOS)
    path = out / f"{name}.jpg"
    crop.convert("RGB").save(path, quality=95, optimize=True)
    print(name, crop.size, path)
