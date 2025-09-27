import * as vscode from 'vscode';
import { SnapshotStore } from './snapshotStore';
import { SnapshotWebviewProvider } from './webview';
// will maybe split into modules layer
export function activate(context: vscode.ExtensionContext){
    console.log('Code Snapshot Manager is now active!!! It is a new day a happy happy day!!');

    //storage
    
    const snapshotStore\ = new SnapshotStore(context);

    //webview provider for sidebar

    const webviewProvider = new SnapshotWebviewProvider(context.extensionUri, snapshotStore);
    context.subscription.push(

                            vscode.window=.registerWebviewViewProvider(SnapshotWebviewProvider.viewType, webviewProvider)
;
    )
}