"""Zips apworld/clickipelago into dist/clickipelago.apworld (tests and caches left out)."""
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = ROOT / "apworld" / "clickipelago"
out = ROOT / "dist" / "clickipelago.apworld"
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(src.rglob("*")):
        if f.is_file() and "__pycache__" not in f.parts and "test" not in f.relative_to(src).parts:
            z.write(f, Path("clickipelago") / f.relative_to(src))
print(f"wrote {out}")
