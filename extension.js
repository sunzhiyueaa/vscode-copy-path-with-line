const vscode = require('vscode');

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('copyPathWithLine.copy', () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage('No active editor');
        return;
      }

      const relativePath = vscode.workspace.asRelativePath(editor.document.uri);
      const startLine = editor.selection.start.line + 1;
      const endLine = editor.selection.end.line + 1;

      let text;
      if (startLine === endLine) {
        text = `${relativePath}:${startLine}`;
      } else {
        text = `${relativePath}:${startLine}-${endLine}`;
      }

      vscode.env.clipboard.writeText(text);
      vscode.window.showInformationMessage(`Copied: ${text}`);
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
