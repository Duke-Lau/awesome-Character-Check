# Character Check Text Generator

[中文](#中文) | [English](#english)

Developed by Duke Leo Lau

## 中文

Character Check Text Generator 是一个字符检测文本生成器，用于按指定版式生成随机大小写英文字母文本，并将目标字符按设定数量随机插入。页面支持预览、PDF 打印导出、Word 文件导出，以及右上角中文 / English 交互界面切换。

### 功能

- 设置目标字符、目标字符个数、行数、每行字符数、字体、字重、字号、行内高度和页边距。
- 支持 A4 横版和竖版。
- 支持单篇生成，也支持多篇合并导出。
- 预览、PDF 和 Word 使用同一套版式参数。
- 页面右上角提供中文 / English 切换按钮。
- 页面左上角显示开发标志：`开发 by Duke Leo Lau`。

### 本地运行

先安装 [Node.js](https://nodejs.org/en) 和 [pnpm](https://pnpm.io/installation)，然后运行：

```sh
pnpm install
pnpm run dev
```

启动后访问：

```txt
http://localhost:3000
```

### 使用方法

1. 在“生成参数”中设置目标字符、目标字符个数和版式参数。
2. 如需生成多篇，选择“多篇合并”并设置生成篇数。
3. 点击“生成预览”查看随机文本。
4. 点击“重新生成预览”可生成新的随机位置。
5. 点击“导出 PDF”，在浏览器打印窗口中选择保存为 PDF。
6. 点击“导出 Word”下载 `.doc` 文件。
7. 点击“清空预览”回到未生成状态。

### 生成规则

- 默认生成 12 行，每行 50 个字符，总计 600 个字符。
- 普通字符从 `A-Z` 和 `a-z` 中随机生成。
- 目标字符按设置数量随机插入。
- 普通随机字符不会额外生成同一个目标字符。
- 多篇模式下，每篇都会重新随机生成，目标字符数量按每篇计算。

### 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS

### 构建

```sh
pnpm run build
```

## English

Character Check Text Generator creates randomized uppercase and lowercase English letter grids, inserts a target character at a configured count, and renders the result with print-ready layout settings. The app supports preview, PDF print export, Word export, and a top-right Chinese / English interface switch.

### Features

- Configure target character, target count, row count, characters per row, font, font weight, font size, line height, and page margin.
- Supports A4 landscape and portrait layouts.
- Generate a single document or merge multiple documents for export.
- Preview, PDF, and Word export share the same layout settings.
- The top-right button switches the interactive page between Chinese and English.
- The top-left mark shows `Developed by Duke Leo Lau`.

### Local Development

Install [Node.js](https://nodejs.org/en) and [pnpm](https://pnpm.io/installation), then run:

```sh
pnpm install
pnpm run dev
```

Open the app at:

```txt
http://localhost:3000
```

### Usage

1. Set the target character, target count, and layout options in Generation Settings.
2. To create multiple documents, choose Merge Multiple and set the document count.
3. Click Generate Preview to render random text.
4. Click Regenerate Preview to create a new random arrangement.
5. Click Export PDF, then save as PDF from the browser print dialog.
6. Click Export Word to download a `.doc` file.
7. Click Clear Preview to return to the initial state.

### Generation Rules

- The default output is 12 rows by 50 characters per row, for 600 characters total.
- Regular characters are randomly selected from `A-Z` and `a-z`.
- The target character is inserted randomly according to the configured count.
- Regular random characters do not create extra copies of the target character.
- In multiple-document mode, every document is randomized independently, and the target count applies per document.

### Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS

### Build

```sh
pnpm run build
```
