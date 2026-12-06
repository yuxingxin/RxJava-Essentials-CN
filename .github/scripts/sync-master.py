#!/usr/bin/env python3
"""Sync Markdown chapters and images from fumadocs branch to master (GitBook) branch."""

import json
import re
import shutil
import sys
from pathlib import Path

LEGACY_FILENAMES = {
    ("chapter4", "lets_take_what_we_need"): "let's_take_what_we_need",
}


def parse_frontmatter(text: str) -> tuple[str | None, str]:
    text = text.lstrip("\ufeff").replace("\r\n", "\n")
    m = re.match(r"^---\n(.*?)\n---\n*", text, flags=re.DOTALL)
    if not m:
        return None, text
    fm, body = m.group(1), text[m.end():]
    title = None
    tm = re.search(r'^title:\s*(.+)$', fm, flags=re.MULTILINE)
    if tm:
        raw_title = tm.group(1).strip()
        if (raw_title.startswith('"') and raw_title.endswith('"')) or (
            raw_title.startswith("'") and raw_title.endswith("'")
        ):
            try:
                title = json.loads(raw_title) if raw_title.startswith('"') else raw_title[1:-1]
            except json.JSONDecodeError:
                title = raw_title[1:-1]
        else:
            title = raw_title
    return title, body


def convert_chapter_md(text: str) -> str:
    title, body = parse_frontmatter(text)
    body = body.lstrip("\n").rstrip()
    body = body.replace("](/images/", "](../images/")
    first_non_empty = next((ln.strip() for ln in body.splitlines() if ln.strip()), "")
    if title and not first_non_empty.startswith("#"):
        body = f"# {title}\n\n{body}" if body else f"# {title}"
    return body + "\n"


def get_page_title(md_path: Path, fallback: str) -> str:
    if not md_path.exists():
        return fallback
    title, _ = parse_frontmatter(md_path.read_text(encoding="utf-8"))
    return title or fallback


def target_stem(chapter_dir: str, slug: str, dst_chapter_dir: Path) -> str:
    legacy = LEGACY_FILENAMES.get((chapter_dir, slug))
    if legacy and (dst_chapter_dir / f"{legacy}.md").exists():
        return legacy
    return slug


def main() -> None:
    if len(sys.argv) != 3:
        raise SystemExit("Usage: sync-master.py <src_fumadocs_dir> <target_master_dir>")

    src_dir = Path(sys.argv[1])
    dst_dir = Path(sys.argv[2])
    content_root = src_dir / "content/docs"

    # Sync images
    src_images = src_dir / "public/images"
    dst_images = dst_dir / "images"
    if src_images.is_dir():
        dst_images.mkdir(parents=True, exist_ok=True)
        for img in src_images.iterdir():
            if img.is_file() and img.name != ".DS_Store":
                shutil.copy2(img, dst_images / img.name)

    # Sync chapters and rebuild SUMMARY.md
    root_meta = json.loads((content_root / "meta.json").read_text(encoding="utf-8"))
    summary_lines = ["# Summary", "", "* [说明](README.md)"]

    for entry in root_meta.get("pages", []):
        if entry == "index":
            continue
        src_ch_dir = content_root / entry
        meta_path = src_ch_dir / "meta.json"
        if not src_ch_dir.is_dir() or not meta_path.exists():
            continue

        dst_ch_dir = dst_dir / entry
        dst_ch_dir.mkdir(parents=True, exist_ok=True)

        ch_meta = json.loads(meta_path.read_text(encoding="utf-8"))
        pages = ch_meta.get("pages", [])
        synced_stems: set[str] = set()

        for idx, slug in enumerate(pages):
            src_md = src_ch_dir / f"{slug}.md"
            if not src_md.exists():
                src_md = src_ch_dir / f"{slug}.mdx"
            if not src_md.exists():
                continue

            out_stem = target_stem(entry, slug, dst_ch_dir)
            synced_stems.add(out_stem)
            out_md = dst_ch_dir / f"{out_stem}.md"
            out_md.write_text(convert_chapter_md(src_md.read_text(encoding="utf-8")), encoding="utf-8")

            page_title = get_page_title(src_md, slug)
            prefix = "* " if idx == 0 else "   * "
            summary_lines.append(f"{prefix}[{page_title}](/{entry}/{out_stem}.md)")

        # Remove deleted chapter pages
        for existing in dst_ch_dir.glob("*.md"):
            if existing.stem not in synced_stems:
                existing.unlink()

    (dst_dir / "SUMMARY.md").write_text("\n".join(summary_lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
