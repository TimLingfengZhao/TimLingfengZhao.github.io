> 这是一篇示例帖子，内容是占位用的，不是真实的研究结论。发了第一篇真正的帖子之后，把 `posts/posts.js` 里的这一项和这个文件删掉就行。

## 帖子是怎么组成的

每篇帖子由两部分组成：

1. `posts/posts.js` 里的一项：标题、日期、标签、一句话简介。
2. `posts/` 下的一个 Markdown 文件：正文。

如果帖子已经发在别处，比如公众号、知乎或者 GitHub，不用搬过来，在 `posts.js` 里写上 `url` 就会变成一条外部链接，点了在新标签页打开。

## 正文支持的排版

正文用 Markdown 写。常用的写法都支持：**加粗**、*斜体*、[链接](https://github.com/TimLingfengZhao)、列表、引用、表格和代码块。

### 代码

```python
import numpy as np

def sharpe(returns, periods=252):
    """年化夏普比率（示例代码）"""
    return np.sqrt(periods) * returns.mean() / returns.std()
```

### 表格

| 写法 | 效果 |
| --- | --- |
| `## 标题` | 二级标题 |
| `**文字**` | 加粗 |
| `![说明](posts/img/xxx.png)` | 插入图片 |

### 引用

> 引用的文字会像这样，左边带一条金色的线。

---

写完之后把文件推送到仓库，网站一两分钟内就会更新。
