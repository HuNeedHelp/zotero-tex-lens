# TeX Lens · 笔记公式预览

在 Zotero 桌面版中打开笔记，正文和表格中以普通文字保存的 LaTeX 公式会在原处排版。单击公式就能编辑源码，移开光标后重新预览。

[下载 1.0.0 安装包](https://github.com/HuNeedHelp/zotero-tex-lens/releases/download/v1.0.0/tex-lens-1.0.0.xpi) · [版本记录](https://github.com/HuNeedHelp/zotero-tex-lens/releases) · [反馈问题](https://github.com/HuNeedHelp/zotero-tex-lens/issues)

![Zotero 编辑器实测，含行内向量、定积分及表格内的求和公式](preview.png)

## 安装与试用

1. 下载上面的 `.xpi` 文件，保留原扩展名。
2. 在 Zotero 的「工具 → 插件」中打开齿轮菜单，选择「从文件安装插件」，选中下载的文件。
3. 打开笔记，或将下面的例子以纯文本粘贴到一篇空白笔记里。把光标移到公式外即可查看排版。

| 用途 | 示例 |
| --- | --- |
| 行内公式 | `\(\lVert x\rVert_2\)` 或 `$x_i^2$` |
| 独立公式 | `\[\int_0^1 x^2\,dx = \frac{1}{3}\]` 或 `$$\sum_{i=1}^n i$$` |

建议优先使用反斜杠形式。为减少金额误判，单美元符号包围的纯数字、紧挨外侧数字或内侧带首尾空格的内容会跳过。金额和公式混排时可以用行内代码保留特定文字。

## 通过 Zotero 插件市场试装

如果你已经安装了 Zotero Add-ons，想在市场里查看和安装此版本，可以临时切换到本项目的单插件目录。此目录独立于市场默认列表。可在[收录申请](https://github.com/syt2/zotero-addons-scraper/pull/395)中查看默认列表的处理进度。

1. 记下市场底部当前选中的源，选择「自定义」。
2. 在「自定义源」中粘贴下面的地址，按回车并刷新。
3. 双击 TeX Lens，点击「安装」。完成后切回原来的源，即可继续浏览其他插件。

```text
https://raw.githubusercontent.com/HuNeedHelp/zotero-tex-lens/main/catalog.json
```

若访问超时，可使用[备用目录](https://cdn.jsdelivr.net/gh/HuNeedHelp/zotero-tex-lens@main/catalog.json)的链接，或直接下载 XPI。

## 适用范围

- 适配 Zotero 10.0.11 至 10.0.x 后续版本，已在 Windows 版 10.0.11 实测。插件使用编辑器内部接口，其他版本需要另行验证。
- 公式两端须在同一段、同一单元格内。支持常用 KaTeX 语法。跨段公式、自定义宏定义、超过 4096 个字符的公式及部分命令无法预览。
- 跳过原生公式、代码和链接。出现解析错误时尽量保留源码。输入时若 Zotero 已自动建立原生公式，则由它继续处理。
- 预览只作用于当前编辑器。禁用插件就能看到原来的文字。同步和导出仍使用存储的内容，其他设备也需要安装插件才能看到预览。手动改动源码会像普通编辑一样保存。
- 问题反馈请附版本号和最小的虚构示例，避免上传私人笔记。

## 工作原理与验证

`bootstrap.js` 识别打开的笔记编辑器。`editor.js` 查找成对的标记，调用 Zotero 自带的数学排版引擎，通过 ProseMirror 的装饰层显示结果。重复公式会复用排版结果。无需导入笔记、转换数据库或配置 API 密钥。

使用 Python 3 运行 `python build.py`，在 `dist/` 生成安装包和带 SHA-256 的更新清单。安装包只包含 `manifest.json`、`bootstrap.js` 和 `editor.js`。

回归检查时，在段落和表格中分别试用上面的例子。点击预览，将 `x` 改成 `z^2`，移开光标后确认结果随之更新。再检查代码、链接、金额和已有的原生公式，最后停用插件检查源码是否完整。

## 使用与费用

1.0.0 可免费下载安装和使用，全部功能离线运行，无需账号、订阅或付费服务。插件不上传笔记，不收集使用数据。Zotero 可通过 GitHub Releases 检查插件更新。本仓库公开源码供查阅，当前未附开源许可证。

## English

TeX Lens previews plain-text LaTeX in Zotero notes and table cells using Zotero’s built-in math renderer. Click a preview to edit its source and move the caret away to typeset it again. Stored notes and exports retain their original format.

Install the XPI from [Releases](https://github.com/HuNeedHelp/zotero-tex-lens/releases/latest) via **Tools → Plugins → gear → Install Plugin From File**. Tested on Zotero 10.0.11 for Windows. Single-paragraph expressions only. Code, links and native math are skipped. Rendering runs locally and is free of charge. Source is public for inspection, with no open-source license granted.
