import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
  let templatesPath = path.join(context.extensionPath, 'templates.json');

  let insertTemplate = vscode.commands.registerCommand('templateFiller.insertTemplate', async () => {
    let templates = JSON.parse(fs.readFileSync(templatesPath, 'utf8'));
    let items = templates.map((t: any) => t.name);
    let selected = await vscode.window.showQuickPick(items);
    if (selected) {
      let template = templates.find((t: any) => t.name === selected);
      let editor = vscode.window.activeTextEditor;
      if (editor) {
        editor.edit(editBuilder => {
          editBuilder.insert(editor.selection.active, template.content);
        });
      }
    }
  });

  let editTemplates = vscode.commands.registerCommand('templateFiller.editTemplates', () => {
    let uri = vscode.Uri.file(templatesPath);
    vscode.commands.executeCommand('vscode.open', uri);
  });

  context.subscriptions.push(insertTemplate, editTemplates);
}

