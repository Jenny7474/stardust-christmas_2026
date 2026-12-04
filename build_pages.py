"""Build static GitHub Pages site; no third-party Python packages required."""
import json
import shutil
from pathlib import Path

root = Path(__file__).resolve().parent
out = root / '_site'
if out.exists():
    shutil.rmtree(out)
out.mkdir()
for name in ('index.html', 'app.js', 'styles.js'):
    shutil.copy2(root / name, out / name)
photos = out / 'photos'
photos.mkdir()
allowed = {'.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'}
names = []
for path in sorted((root / 'photos').iterdir(), key=lambda p: (p.name.casefold(), p.name)):
    if path.is_file() and not path.is_symlink() and not path.name.startswith('.') and path.suffix.lower() in allowed:
        shutil.copy2(path, photos / path.name)
        names.append(path.name)
(photos / 'manifest.json').write_text(json.dumps(names, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
(out / '.nojekyll').touch()
print(f'Built {len(names)} photos in {out}')
