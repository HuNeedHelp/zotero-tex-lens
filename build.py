"""Build the release archive from an explicit, private-data-free file list."""
import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parent
manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))
meta = manifest["applications"]["zotero"]
version = manifest["version"]
dest = root / "dist"
dest.mkdir(exist_ok=True)
package = dest / f"tex-lens-{version}.xpi"
with ZipFile(package, "w") as archive:
    for name in ("manifest.json", "bootstrap.js", "editor.js"):
        data = (root / name).read_text(encoding="utf-8").encode("utf-8")
        archive.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED)
update = {
    "version": version,
    "update_link": f"{manifest['homepage_url']}/releases/download/v{version}/{package.name}",
    "update_hash": "sha256:" + hashlib.sha256(package.read_bytes()).hexdigest(),
    "applications": {"zotero": {key: meta[key] for key in ("strict_min_version", "strict_max_version")}},
}
updates = {"addons": {meta["id"]: {"updates": [update]}}}
(dest / "updates.json").write_text(json.dumps(updates, indent=2) + "\n", encoding="utf-8")
