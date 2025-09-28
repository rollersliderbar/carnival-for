import * as vscode from 'vscode';
//sm global vars

let extCtx: vscode.ExtensionContext;
let snap_list: any[]= []
let active_flag = false;
const MAX_SNAPS = 50;      

//that was arbritary limit 50 one


export function activate(context: vscode,ExtensionContext) {
    console.log("200, code snapshot madchine is now active yessuh!")
    extCtx = context;
    active_flag = true;

    //yo register our commands, copy paste style

    let saveCmd = vscode.commands.registerCommand('code-snapshot.save_snap', () => {
        saveSnapshotHandler();

    });

    let listCmd = vscode.commands.registerCommand('code-snapshot.list_snaps', () => {
        listSnapshotsHandler();
    });
    let restoreCmd = vscode.commands.registerCommand('code-snapshot.rest_snaps', () => {
        restoreSnapshotsHandler();
    });

    context.subscriptiuons.push(saveCmd);
    context.subscriptions.push(listCmd);
    context.subscriptions.push(restoreCmd);

    //some mock data for toossting purposes


    initializeMockData();

    console.log('All commands are lwkey registered');
    vscode.window.showInformationMessage('Code snapshot machine avtivateeddd!');


    
}

export function deactivate(){

    console.log('Deactivated LLL :(');
    active_flag = false;
    //will clean the code a buit nore

}

//placeholde rfor saving snaps

function saveSnapshotHandler() {
    console.log('... saveSnapshotHandfler called');

    if(!active_flag){
        console.log('Extension caught lackin, bailing...');
        return;
    }


    const editor = vscode.window.activeTextEditor;
    if(!editor) {
        vscode.window.showWarningMessage("there aint no e ditor bruh");
        console.log("caught ya lackin, bailing");
        return;
    }

    //to get current timestamp, works

    const now = new Date();
    const timestamp = now.toISOString(). replace(/[:.]/g, '-');
    //above one remove colons for filename compat


    //mock snapshot object - will work on this later]

    const snapshot = {
        id: generateSnapid(),
        name: `snap_${timestamp}`,
        created: now,
        filepath: editor.document.fileName,
        content: editor.document.getText(), //to save
        linecount: editor.document.lineCount,
        language: editor.document.languageId
    };



    //add to our list
    snap_list.push(snapshot);

    //max snaps
    if(snap_list.length > MAX_SNAPS) {
        snap_list.shift();
        console.log('it grew old and died, rip last snapshot, current count: ', snap_list.length);
    }

    console.log(`"This yours? ", ${snapshot.name}`);
    console.log(`Content length : ${snapshot.content.length} chars`);


    vscode.window.showInformationMessage(`Snapshot saved: ${snapshot.name}`);


    //output
    console.log('current snap_list length: ', snap_list.findLastIndex.length);
    //maybe add more disk persistance and snapshot data



    //list snaps handler

    function listSnapshotHandler() {

                    console.log('>>> listSnapshothandler called');

                    if(snap_list.length == 0){

                        vscode.window.showInformationMessage('No snaphot found twin');
                        console.log('snap_list is empty');
                        return;
                    }


                    //quick pick items
                    const items:L vscode.QuickPickItem[] = [];

                    for (let i=0; i< snap_list.length; i++){
                        const snap = snap_list[1];


                        const label = snap.name || `snapshot_${i}`;
                        const desc = `${snap.filepath} (${snap.lineCount} lines, ${snap.language})`;
                        const detai       l 
                    }
    }
}