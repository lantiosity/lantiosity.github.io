"""生成页面所需的思源宋体精简子集。

依赖：pip install fonttools brotli
用法：python scripts/subset-font.py
修改主页文案后重新运行即可；子集只包含页面实际出现的字符，
从而把中文衬线字体的传输体积从数 MB 降到约 200 KB。
"""

from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
SOURCE = (
    ROOT
    / "node_modules"
    / "@fontsource-variable"
    / "noto-serif-sc"
    / "files"
    / "noto-serif-sc-chinese-simplified-wght-normal.woff2"
)
OUTPUT = ROOT / "src" / "assets" / "noto-serif-sc-subset.woff2"
BUILD = ROOT / "build"
CHARS_FILE = BUILD / "serif-subset-chars.txt"

EXTRA = (
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz "
    "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
    "，。；：？！、（）“”‘’《》【】—…·℃×÷−+±≤≥©®™"
)


def main() -> int:
    texts = [
        path.read_text(encoding="utf-8")
        for path in (ROOT / "index.html", ROOT / "src" / "main.ts", ROOT / "src" / "release-sync.ts")
    ]
    chars = sorted({char for char in "\n".join(texts) + EXTRA if char >= " "})
    BUILD.mkdir(exist_ok=True)
    CHARS_FILE.write_text("".join(chars), encoding="utf-8")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    result = subprocess.run(
        [
            sys.executable,
            "-m",
            "fontTools.subset",
            str(SOURCE),
            f"--text-file={CHARS_FILE}",
            f"--output-file={OUTPUT}",
            "--flavor=woff2",
            "--layout-features=kern,liga,clig,calt,locl,ccmp,mark,mkmk",
            "--no-hinting",
        ],
        check=False,
    )
    if result.returncode == 0:
        print(f"已生成 {OUTPUT.relative_to(ROOT)}（{len(chars)} 个字符，{OUTPUT.stat().st_size / 1024:.0f} KB）")
    return result.returncode


if __name__ == "__main__":
    raise SystemExit(main())
