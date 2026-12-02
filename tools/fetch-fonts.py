#!/usr/bin/env python3
"""把网站用到的字体下载到 assets/fonts/，让字体随网站一起托管，不依赖外部字体服务。

中文字体很大，所以只下载网站里实际出现过的字（子集）。
改了 data/content.js 里的中文、或者发了新帖子（posts/）之后，重新运行一次本脚本：

    python3 tools/fetch-fonts.py

（脚本需要能访问 fonts.googleapis.com。没运行也不会坏：新出现的字会用系统自带字体显示。）
"""
import pathlib
import re
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "fonts"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"

# 网站里所有可能出现文字的文件
sources = [ROOT / "index.html", ROOT / "data" / "content.js", ROOT / "posts" / "posts.js",
           *sorted(p for p in (ROOT / "js").rglob("*.js") if "vendor" not in p.parts)]
posts = sorted((ROOT / "posts").glob("*.md"))          # 帖子正文只进宋体的子集
read = lambda files: "".join(p.read_text(encoding="utf-8") for p in files)
text = read(sources)
cjk = "".join(sorted(set(re.findall(r"[ -⁯　-〿一-鿿＀-￯]", text + read(posts)))))
han = "".join(sorted(set(re.findall(r"[一-鿿]", text))))
latin = "".join(chr(c) for c in range(32, 127))

FONTS = [
    # (CSS 里的字体名, Google Fonts 上的名字, 要包含的字, 文件名)
    ("LXGW WenKai TC", "LXGW WenKai TC", han, "lxgw-wenkai.woff2"),   # 楷体：首屏中文名、座右铭、每首歌下面的那句话（不含标点，标点用系统字体）
    ("Zhi Mang Xing", "Zhi Mang Xing", han, "zhi-mang-xing.woff2"),   # 行书（笔画粗）：各板块标题旁的中文小字
    ("Long Cang", "Long Cang", han, "long-cang.woff2"),               # 行书（笔画细）：唱片下方的引语
    ("Noto Serif SC", "Noto Serif SC", cjk, "noto-serif-sc.woff2"),
    ("Pinyon Script", "Pinyon Script", latin, "pinyon-script.woff2"),  # 英文花体：Musics 标题下的小字
]


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60).read()


OUT.mkdir(parents=True, exist_ok=True)
css = ["/* 由 tools/fetch-fonts.py 生成，不要手改 */"]
for family, gname, chars, filename in FONTS:
    api = "https://fonts.googleapis.com/css2?" + urllib.parse.urlencode({"family": gname, "text": chars, "display": "swap"})
    sheet = get(api).decode("utf-8")
    url = re.search(r"url\((https://[^)]+)\)", sheet).group(1)
    data = get(url)
    (OUT / filename).write_bytes(data)
    css.append(
        "@font-face { font-family: '%s'; font-style: normal; font-weight: 400; font-display: swap; "
        "src: url('../assets/fonts/%s') format('woff2'); }" % (family, filename)
    )
    print("%-16s %4d 个字  %6.1f KB  -> assets/fonts/%s" % (family, len(chars), len(data) / 1024, filename))

(ROOT / "css" / "fonts.css").write_text("\n".join(css) + "\n", encoding="utf-8")
print("已写入 css/fonts.css")
