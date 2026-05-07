# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

VS Code extension ("Copy Path with Line") that copies the relative file path with selected line numbers to the clipboard. Format: `src/foo.js:42` (single line) or `src/foo.js:10-20` (range).

## Commands

- **Lint:** `npm run lint` (runs ESLint via the `pretest` script)
- **Package for distribution:** `vsce package` (produces a `.vsix` file)

There is no test suite configured.

## Architecture

Single-file extension — all logic is in `extension.js`:
- `activate()` registers the `copyPathWithLine.copy` command
- The command reads `editor.selection`, computes the relative path via `vscode.workspace.asRelativePath()`, formats it with line numbers, and writes to clipboard
- Entry point declared in `package.json` → `"main": "./extension.js"`

The extension contributes one command, a keyboard shortcut (`Ctrl+Shift+C` / `Cmd+Shift+C`), and an editor context menu entry — all declared in `package.json` under `contributes`.

## Key Constraints

- Engine requirement: VS Code `^1.74.0`
- Pure JavaScript (no TypeScript, no build step)
- `@types/vscode` is a devDependency for editor IntelliSense only
