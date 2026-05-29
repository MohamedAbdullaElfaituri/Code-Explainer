import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

	console.log('code-explainer is now active!');

	let disposable = vscode.commands.registerCommand('code-explainer.explainCode', () => {

		const editor = vscode.window.activeTextEditor;

		if (!editor) {
			vscode.window.showErrorMessage("No active editor found!");
			return;
		}

		const selection = editor.selection;
		const selectedText = editor.document.getText(selection);

		if (!selectedText) {
			vscode.window.showWarningMessage("Please select some code first!");
			return;
		}

		const explanation = simpleExplain(selectedText);

		vscode.window.showInformationMessage(explanation);
	});

	context.subscriptions.push(disposable);
}

function simpleExplain(code: string): string {

	const lower = code.toLowerCase();

	if (lower.includes("for")) {
		return "This code contains a loop (for) that repeats a block of code multiple times.";
	}

	if (lower.includes("while")) {
		return "This code uses a while loop that runs while a condition is true.";
	}

	if (lower.includes("if")) {
		return "This code contains a conditional statement (if) that runs logic based on conditions.";
	}

	if (lower.includes("function")) {
		return "This code defines a function, which is reusable logic block.";
	}

	if (lower.includes("return")) {
		return "This code returns a value from a function.";
	}

	return "This code performs some operations. (Basic explanation - AI version coming next 🚀)";
}

export function deactivate() {}