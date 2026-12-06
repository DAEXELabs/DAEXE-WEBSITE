from PIL import Image
from pathlib import Path
source = Path("public/daexe-icon.png")
im = Image.open(source).convert("RGBA")
alpha = im.getchannel("A")
bbox = alpha.point(lambda p: 255 if p >= 24 else 0).getbbox()
if not bbox:
    raise RuntimeError("Logo is empty")
print("Source:", im.size, source.stat().st_size, "visible bounds:", bbox)
# Retain a small margin to avoid clipping antialiased edges.
l,t,r,b = bbox
pad = 8
im = im.crop((max(0,l-pad),max(0,t-pad),min(im.width,r+pad),min(im.height,b+pad)))
im.thumbnail((512,512), Image.Resampling.LANCZOS)
out = Path("public/daexe-icon.webp")
im.save(out, "WEBP", quality=90, method=6)
print("Optimized:", im.size, out.stat().st_size)
assert out.stat().st_size < source.stat().st_size / 4
