from pathlib import Path

# Cấu hình đường dẫn thư mục nguồn và file Markdown đầu ra
SOURCE_DIR = Path("D:/MT5-Dev")
OUTPUT_MD = Path("DIRECTORY_STRUCTURE.md")

# Các thư mục hoặc phần mở rộng file muốn bỏ qua (tùy chọn)
IGNORE_DIRS = {".git", "__pycache__", ".vscode", ".idea"}
IGNORE_EXTS = {".ex5", ".ex4"}


def build_tree_lines(root: Path, prefix: str = "") -> list[str]:
    lines = []
    entries = [
        p for p in root.iterdir()
        if not (p.is_dir() and p.name in IGNORE_DIRS)
        and not (p.is_file() and p.suffix.lower() in IGNORE_EXTS)
    ]
    # Sắp xếp: thư mục trước, file sau, theo thứ tự bảng chữ cái
    entries.sort(key=lambda p: (p.is_file(), p.name.lower()))

    for index, path in enumerate(entries):
        is_last = index == len(entries) - 1
        connector = "└── " if is_last else "├── "
        suffix = "/" if path.is_dir() else ""
        lines.append(f"{prefix}{connector}{path.name}{suffix}")

        if path.is_dir():
            extension = "    " if is_last else "│   "
            lines.extend(build_tree_lines(path, prefix + extension))

    return lines


def export_to_markdown(source: Path, output: Path) -> None:
    if not source.exists():
        print(f"Không tìm thấy thư mục: {source.resolve()}")
        return

    tree_lines = [f"{source.name}/"] + build_tree_lines(source)
    tree_block = "\n".join(tree_lines)

    md_content = (
        f"# Cấu trúc thư mục `{source.name}`\n\n"
        f"```text\n"
        f"{tree_block}\n"
        f"```\n"
    )

    output.write_text(md_content, encoding="utf-8")
    print(f"Đã xuất thành công ra file: {output.resolve()}")


if __name__ == "__main__":
    export_to_markdown(SOURCE_DIR, OUTPUT_MD)