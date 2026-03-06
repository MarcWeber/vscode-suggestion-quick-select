import vscode from "vscode"

export const  activate = (context: vscode.ExtensionContext)  => {
    let disposable = vscode.commands.registerCommand('quickselect.selectNth', async (n) => {
        for (let i = 1; i < n; i++) {
            await vscode.commands.executeCommand('selectNextSuggestion');
        }
        await vscode.commands.executeCommand('acceptSelectedSuggestion');
        // await vscode.window.showInformationMessage(String(n))
    });
    context.subscriptions.push(disposable);
    // let disposable2 = vscode.commands.registerCommand('quickselect.nine', async () => {
    //     await vscode.window.showInformationMessage("nine")
    // });
    // context.subscriptions.push(disposable2);
}

export const deactivate = () => {}
