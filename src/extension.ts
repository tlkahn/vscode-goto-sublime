import * as vscode from 'vscode';
import { execFile } from 'child_process';
import * as path from 'path';

function sublPath(): string {
  return vscode.workspace.getConfiguration('gotoSublime').get<string>('path', 'subl');
}

function runSubl(args: string[]): void {
  const cli = sublPath();
  execFile(cli, args, (error) => {
    if (error) {
      vscode.window.showErrorMessage(
        `Failed to run "${cli}": ${error.message}. Set "gotoSublime.path" to the absolute path of the subl CLI.`
      );
    }
  });
}

function openFile(): void {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showWarningMessage('No active editor.');
    return;
  }
  const doc = editor.document;
  if (doc.uri.scheme !== 'file') {
    vscode.window.showWarningMessage('Active document is not a file on disk.');
    return;
  }
  const pos = editor.selection.active;
  runSubl([`${doc.uri.fsPath}:${pos.line + 1}:${pos.character + 1}`]);
}

function openProjectRoot(): void {
  const editor = vscode.window.activeTextEditor;
  let root: string | undefined;

  if (editor && editor.document.uri.scheme === 'file') {
    root = vscode.workspace.getWorkspaceFolder(editor.document.uri)?.uri.fsPath;
  }
  if (!root) {
    root = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
  }
  if (!root && editor && editor.document.uri.scheme === 'file') {
    root = path.dirname(editor.document.uri.fsPath);
  }
  if (!root) {
    vscode.window.showErrorMessage('No project root found: no workspace folder and no file-backed active editor.');
    return;
  }
  runSubl([root]);
}

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand('gotoSublime.openFile', openFile),
    vscode.commands.registerCommand('gotoSublime.openProjectRoot', openProjectRoot)
  );
}

export function deactivate(): void {}
