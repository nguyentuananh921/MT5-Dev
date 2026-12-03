from mcp.server.mcpserver import MCPServer
import json
import os

mcp = MCPServer("mt5-dev-tools")

@mcp.tool()
def list_mt5_modules(folder: str = "Include") -> list[str]:
    """Liệt kê các file thư viện MQL5 trong dự án MT5-Dev."""
    target = os.path.join(r"D:\MT5-Dev", folder)
    if not os.path.exists(target):
        return [f"Không tìm thấy thư mục: {target}"]
    return os.listdir(target)


#--- Rule Gate check (2026-11-28, skills\Config\.claude\settings.json, Stop hook): a reply that reports a "finding" (không clear, sai, lặp, lệch...)
#--- must show the document it was checked against ("Đã đối chiếu: ..."), else the agent is sent back to check root skills\AGENTS.md first
FINDING_WORDS = ("không clear", "chưa clear", "không đúng", "chưa đúng", "trùng", "lặp", "lệch", "mâu thuẫn", "chưa có định nghĩa", "chưa đạt")
CHECKED_MARK = "đã đối chiếu"


def _last_assistant_text(transcript_path: str) -> str:
    """The text of the last assistant turn of the transcript (JSONL): every text block after the last prompt of the user."""
    texts = []
    with open(transcript_path, encoding="utf-8") as f:
        for line in f:
            try:
                entry = json.loads(line)
            except ValueError:
                continue
            message = entry.get("message") or {}
            content = message.get("content")
            if entry.get("type") == "user":
                is_prompt = isinstance(content, str) or any(isinstance(b, dict) and b.get("type") == "text" for b in (content or []))
                if is_prompt:
                    texts = []   # a new prompt: only the reply to it counts
            elif entry.get("type") == "assistant" and isinstance(content, list):
                texts += [b.get("text", "") for b in content if isinstance(b, dict) and b.get("type") == "text"]
    return "\n".join(texts)


@mcp.tool()
def check_rule_gate(transcript_path: str, stop_hook_active: str = "false") -> dict:
    """Stop hook: a reply reporting a finding without "Đã đối chiếu: <document>" is blocked (root skills\\AGENTS.md, Rule Gate Clear Understand / DRY)."""
    if str(stop_hook_active).lower() == "true" or not transcript_path or not os.path.exists(transcript_path):
        return {}   # already sent back once for this reply, or nothing to read: let it stop
    text = _last_assistant_text(transcript_path).lower()
    found = [word for word in FINDING_WORDS if word in text]
    if not found or CHECKED_MARK in text:
        return {}
    return {"decision": "block",
            "reason": f"Câu trả lời nêu vấn đề ({', '.join(found)}) mà không có dòng 'Đã đối chiếu: ...'. Đối chiếu root skills\\AGENTS.md "
                      "(Rule Gate) và Notes liên quan trước: document đã trả lời thì áp dụng và bỏ vấn đề; còn thì ghi rõ 'Đã đối chiếu: <document#anchor>'."}


if __name__ == "__main__":
    mcp.run()
