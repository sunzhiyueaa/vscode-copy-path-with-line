# Copy Path with Line / 复制路径（含行号）

VSCode extension to copy the relative file path with selected line numbers.

复制文件的相对路径及选中的行号到剪贴板。

## Features / 功能

- Copy relative path with line number: `src/foo.js:42`
- Copy relative path with line range: `src/foo.js:10-20`
- Works with multi-line selections
- 复制相对路径和行号：`src/foo.js:42`
- 复制相对路径和行范围：`src/foo.js:10-20`
- 支持多行选择

## Installation / 安装

### From VSIX file / 通过 VSIX 文件安装

1. Package the extension / 打包插件：
   ```bash
   npm install
   npm install -g @vscode/vsce
   vsce package
   ```
2. In VS Code, open the Extensions panel (`Ctrl+Shift+X`), click `...` → **Install from VSIX...**, and select the generated `.vsix` file.
   在 VS Code 中打开扩展面板（`Ctrl+Shift+X`），点击右上角 `...` → **Install from VSIX...**，选择生成的 `.vsix` file。

### From source / 从源码安装

1. Clone this repository / 克隆仓库：
   ```bash
   git clone <repo-url>
   cd vscode-copy-path-with-line
   ```
2. Install dependencies / 安装依赖：
   ```bash
   npm install
   ```
3. Press `F5` to launch the Extension Development Host / 按 `F5` 启动扩展宿主进行调试。

## Usage / 使用方法

- **Keyboard shortcut / 快捷键**: `Ctrl+Shift+C` (Mac: `Cmd+Shift+C`)
- **Context menu / 右键菜单**: Right-click in editor → "Copy Relative Path with Line" / 在编辑器中右键 → "Copy Relative Path with Line"

## Development / 开发

### Prerequisites / 前置条件

- [Node.js](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/) v1.74.0+

### Debug / 调试

1. Open this project in VS Code / 用 VS Code 打开本项目
2. Press `F5` to launch the Extension Development Host / 按 `F5` 启动扩展宿主
3. In the new window, open a file, select lines, and press `Ctrl+Shift+C` to test / 在新窗口中打开文件，选中行，按 `Ctrl+Shift+C` 测试

### Lint / 代码检查

```bash
npm run lint
```

### Package / 打包

```bash
vsce package
```

## License / 许可证

MIT
