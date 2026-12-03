import io
import re
import shutil
import time
import tokenize
from pathlib import Path
from deep_translator import GoogleTranslator
from langdetect import detect, LangDetectException

# --- CẤU HÌNH ---
SOURCE_DIR = Path(r"E:\Temp\mt5_python_ea_suite")
OUTPUT_DIR = Path(r"E:\Temp\mt5_python_ea_suite_En")

# Có dịch docstring ("""...""" / '''...''') hay không
TRANSLATE_DOCSTRINGS = True

translator = GoogleTranslator(source="auto", target="en")
translation_cache: dict[str, str] = {}


def needs_translation(text: str) -> bool:
    """Kiểm tra xem đoạn text có chứa ngôn ngữ lạ (không phải tiếng Anh) hay không."""
    letters = re.findall(r"[^\W\d_]", text, flags=re.UNICODE)
    if len(letters) < 2:
        return False

    try:
        lang = detect(text)
        return lang != "en"
    except LangDetectException:
        return any(ord(ch) > 127 for ch in text)


def translate_text_cached(clean_text: str) -> str:
    """Dịch nội dung sang tiếng Anh có sử dụng cache."""
    if clean_text in translation_cache:
        return translation_cache[clean_text]

    time.sleep(0.2)
    translated = translator.translate(clean_text)
    if translated:
        translation_cache[clean_text] = translated
        return translated
    return clean_text


def is_docstring_token(tokens: list[tokenize.TokenInfo], idx: int) -> bool:
    """Kiểm tra token STRING có phải là docstring (đầu file, đầu class/def/block) hay không."""
    if tokens[idx].type != tokenize.STRING:
        return False

    prev_idx = idx - 1
    while prev_idx >= 0 and tokens[prev_idx].type in (
        tokenize.NL,
        tokenize.NEWLINE,
        tokenize.INDENT,
        tokenize.DEDENT,
        tokenize.COMMENT,
    ):
        prev_idx -= 1

    if prev_idx < 0:
        return True
    return tokens[prev_idx].type == tokenize.OP and tokens[prev_idx].string == ":"


def translate_python_content(source_text: str) -> tuple[str, bool]:
    """Dịch comment # và docstring trong mã nguồn Python bằng tokenize."""
    has_foreign = False
    try:
        tokens = list(tokenize.generate_tokens(io.StringIO(source_text).readline))
    except tokenize.TokenError:
        return source_text, False

    replacements: list[tuple[tuple[int, int], tuple[int, int], str]] = []

    for idx, tok in enumerate(tokens):
        if tok.type == tokenize.COMMENT:
            raw = tok.string
            body = raw[1:]
            stripped = body.strip()
            if not stripped or not needs_translation(stripped):
                continue

            try:
                translated = translate_text_cached(stripped)
                has_foreign = True
                leading_ws = body[: len(body) - len(body.lstrip(" \t"))]
                if not leading_ws:
                    leading_ws = " "
                replacements.append((tok.start, tok.end, f"#{leading_ws}{translated}"))
            except Exception as e:
                print(f"   [!] Lỗi dịch comment '{stripped[:40]}...': {e}")

        elif TRANSLATE_DOCSTRINGS and is_docstring_token(tokens, idx):
            raw = tok.string
            for quote in ('"""', "'''"):
                if raw.startswith(quote) and raw.endswith(quote) and len(raw) >= 6:
                    inner = raw[3:-3]
                    stripped = inner.strip()
                    if not stripped or not needs_translation(stripped):
                        break
                    try:
                        translated = translate_text_cached(stripped)
                        has_foreign = True
                        leading_ws = inner[: len(inner) - len(inner.lstrip(" \t\r\n"))]
                        trailing_ws = inner[len(inner.rstrip(" \t\r\n")) :]
                        new_doc = f"{quote}{leading_ws}{translated}{trailing_ws}{quote}"
                        replacements.append((tok.start, tok.end, new_doc))
                    except Exception as e:
                        print(f"   [!] Lỗi dịch docstring '{stripped[:40]}...': {e}")
                    break

    if not replacements:
        return source_text, False

    lines = source_text.splitlines(keepends=True)
    line_offsets = [0]
    for line in lines:
        line_offsets.append(line_offsets[-1] + len(line))

    def to_index(row: int, col: int) -> int:
        return line_offsets[row - 1] + col

    result = source_text
    for (s_row, s_col), (e_row, e_col), new_str in sorted(
        replacements, key=lambda item: item[0], reverse=True
    ):
        start_idx = to_index(s_row, s_col)
        end_idx = to_index(e_row, e_col)
        result = result[:start_idx] + new_str + result[end_idx:]

    return result, has_foreign


def read_text_file(file_path: Path) -> str | None:
    """Đọc file văn bản/mã nguồn với các bảng mã phổ biến."""
    for enc in ("utf-8-sig", "utf-8", "utf-16", "cp1251"):
        try:
            with open(file_path, "r", encoding=enc) as f:
                return f.read()
        except UnicodeDecodeError:
            continue
        except OSError as e:
            print(f"   [!] Lỗi đọc file {file_path.name}: {e}")
            return None
    return None


def copy_as_is(src_file: Path, dst_file: Path) -> None:
    """Copy nguyên vẹn file sang thư mục đích."""
    dst_file.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src_file, dst_file)


def process_file(src_file: Path, out_file: Path) -> None:
    rel_path = src_file.relative_to(SOURCE_DIR)
    print(f"--- Đang xử lý: {rel_path} ---")

    content = read_text_file(src_file)
    if content is None:
        copy_as_is(src_file, out_file)
        print(f"   => Copy nguyên file: {rel_path}")
        return

    if src_file.suffix.lower() == ".py":
        new_content, has_foreign = translate_python_content(content)
    else:
        # Dự phòng cho file text/code khác không phải .py: copy nguyên vẹn
        new_content, has_foreign = content, False

    out_file.parent.mkdir(parents=True, exist_ok=True)

    if not has_foreign:
        copy_as_is(src_file, out_file)
        print(f"   => Không có ngôn ngữ lạ, copy nguyên: {rel_path}")
    else:
        with open(out_file, "w", encoding="utf-8") as f:
            f.write(new_content)
        print(f"   => Đã dịch và lưu: {rel_path}")


def main() -> None:
    if not SOURCE_DIR.exists():
        print(f"Thư mục nguồn không tồn tại: {SOURCE_DIR}")
        return

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for src_file in SOURCE_DIR.rglob("*"):
        if not src_file.is_file():
            continue
        if OUTPUT_DIR in src_file.parents or src_file == OUTPUT_DIR:
            continue

        rel_path = src_file.relative_to(SOURCE_DIR)
        out_file = OUTPUT_DIR / rel_path
        process_file(src_file, out_file)

    print(f"\n--- HOÀN TẤT! Kết quả lưu tại: {OUTPUT_DIR} ---")


if __name__ == "__main__":
    main()