#!/usr/bin/env python3
"""Generate per-scene voiceover with edge-tts and emit caption timing data.

Outputs:
  public/audio/scene{N}.mp3
  src/data/scenes.json  — [{id, title, audio, durationSec, captions:[{text,start,end}]}]
"""
import asyncio
import json
import re
import subprocess
from pathlib import Path

import edge_tts

VOICE = "zh-CN-YunxiNeural"
ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
DATA_DIR = ROOT / "src" / "data"

SCENES = [
    ("hook", "Hook", "你的 Claude Code，是不是想到哪写到哪？没计划、没测试，代码一把梭。"),
    ("what", "是什么", "Superpowers，就是给它装上工程纪律的技能库。开源项目，一行命令就能装。"),
    ("workflow", "四阶段工作流", "装完之后，它不再上来就写代码，而是强制走四步：先头脑风暴，再写计划，然后实现，最后审查。每一步都有章法。"),
    ("mechanisms", "三大硬核机制", "还有三件硬核的事：TDD 红绿循环，先写测试再写代码；子代理并行干活，互不干扰；worktree 隔离，主分支永远干净。"),
    ("compare", "对比", "以前你说个需求，它闷头就写，写崩了再改。现在，它先跟你对齐方案，出一份计划文档，你点头它才动手。"),
    ("cta", "CTA", "一行命令，给你的 Claude Code 装上超能力。安装命令我放屏幕上了，链接在评论区，快去试试。"),
]

PUNCT = "，。？！；：、"

# 多音字纠音：朗读用同音字替身（字数必须相同），字幕仍显示原文
TTS_SUBS = [
    ("一行", "一航"),  # háng，防止读成 xíng
]


def to_tts_text(text: str) -> str:
    for src, dst in TTS_SUBS:
        text = text.replace(src, dst)
    return text


def split_lines(text: str):
    """Split narration into short caption lines on punctuation."""
    parts = [p for p in re.split(f"[{PUNCT}]", text) if p.strip()]
    return [p.strip() for p in parts]


def norm(s: str) -> str:
    """Strip punctuation/spaces for char-level alignment."""
    return re.sub(f"[{PUNCT}\\s]", "", s)


async def synth(scene_id: str, text: str):
    mp3 = AUDIO_DIR / f"{scene_id}.mp3"
    communicate = edge_tts.Communicate(
        to_tts_text(text), VOICE, boundary="WordBoundary"
    )
    boundaries = []
    with open(mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                boundaries.append({
                    "text": norm(chunk["text"]),
                    "start": chunk["offset"] / 1e7,
                    "end": (chunk["offset"] + chunk["duration"]) / 1e7,
                })
    return mp3, boundaries


def mp3_duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def align_captions(lines, boundaries):
    """Assign each caption line a [start, end] from word boundaries by char count."""
    captions = []
    bi = 0  # boundary index
    consumed = 0  # chars consumed within current boundary
    for line in lines:
        need = len(norm(line))
        start = None
        end = None
        while need > 0 and bi < len(boundaries):
            b = boundaries[bi]
            avail = len(b["text"]) - consumed
            if start is None:
                start = b["start"]
            take = min(need, avail)
            need -= take
            consumed += take
            end = b["end"]
            if consumed >= len(b["text"]):
                bi += 1
                consumed = 0
        captions.append({"text": line, "start": round(start or 0, 3),
                         "end": round(end or 0, 3)})
    return captions


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    data = []
    for scene_id, title, text in SCENES:
        mp3, boundaries = await synth(scene_id, text)
        dur = mp3_duration(mp3)
        captions = align_captions(split_lines(text), boundaries)
        data.append({
            "id": scene_id,
            "title": title,
            "audio": f"audio/{scene_id}.mp3",
            "durationSec": round(dur, 3),
            "captions": captions,
        })
        print(f"{scene_id}: {dur:.2f}s, {len(captions)} caption lines")
    out = DATA_DIR / "scenes.json"
    out.write_text(json.dumps(data, ensure_ascii=False, indent=2))
    print(f"wrote {out}")


if __name__ == "__main__":
    asyncio.run(main())
