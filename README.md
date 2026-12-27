<h1 align="center">TeX Lens</h1>

<p align="center">
  <a href="./README.md"><img src="./docs/zh-active.svg" alt="简体中文" width="102" height="32"></a>
  <a href="./README.en.md"><img src="./docs/en.svg" alt="English" width="102" height="32"></a>
</p>

<p align="center">在 Zotero 笔记的正文和表格里自动预览 LaTeX 公式。点击公式就能编辑源码。</p>

<p align="center">
  <strong><a href="https://github.com/HuNeedHelp/zotero-tex-lens/releases/download/v1.0.0/tex-lens-1.0.0.xpi">下载 TeX Lens 1.0.0 (.xpi)</a></strong> ·
  <a href="https://github.com/HuNeedHelp/zotero-tex-lens/releases">版本记录</a> ·
  <a href="https://github.com/HuNeedHelp/zotero-tex-lens/issues">反馈问题</a>
</p>

<p align="center">
  <img src="./docs/preview-zh.png" width="660" alt="Zotero 笔记中的行内公式，以及表格里并排展示的 LaTeX 源码和公式预览">
</p>

## 安装

适用于 Zotero 桌面版 **10.0.11 至 10.0.x**，已在 Windows 版 10.0.11 测试。

1. 下载上方的 `.xpi` 文件，无需解压。
2. 打开 Zotero 的 **工具 → 插件**，点击齿轮，选择 **从文件安装插件**。
3. 选中下载的文件并确认安装。打开笔记，已有的公式会自动显示。

<details>
<summary>通过 Zotero 插件市场安装</summary>

在市场底部记下当前数据源，切换到「自定义」，粘贴下面的地址并刷新。

```text
https://raw.githubusercontent.com/HuNeedHelp/zotero-tex-lens/main/catalog.json
```

这个源只显示 TeX Lens。双击插件并安装，完成后切回原来的源。[查看默认市场收录进度](https://github.com/syt2/zotero-addons-scraper/pull/395)

</details>

## 试一试

把下面两行以纯文本粘贴到笔记里。**点击公式**可编辑源码，**把光标移到公式外**即可看到更新后的排版。

```text
行内公式 \(E=mc^2\)
\[\int_0^1 x^2\,dx = \frac{1}{3}\]
```

也支持 `$...$` 和 `$$...$$`。金额和公式混排时，建议用 `\(...\)` 表示行内公式。

<details>
<summary>公式仍显示为源码？</summary>

- 检查公式两端的符号是否配对。公式不能跨段落或跨单元格。
- 插件会跳过代码和链接。已有的 Zotero 原生公式仍由 Zotero 处理。
- 排版使用 Zotero 内置的 KaTeX。自定义宏、部分命令和超过 4096 个字符的公式无法预览。

</details>

## 使用与费用

TeX Lens 1.0.0 完全免费，离线排版，无需账号，不上传笔记。源码公开，当前未附开源许可证。

预览不会改写笔记。同步和导出保留原始文本，手动编辑的内容照常保存。其他设备也需要安装插件才能看到预览。
