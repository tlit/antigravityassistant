import * as vscode from 'vscode';
import * as path from 'path';
import { spawn, ChildProcess } from 'child_process';

let backendProcess: ChildProcess | null = null;

export function activate(context: vscode.ExtensionContext) {
    console.log('Antigravity Voice Extension is active!');

    // 1. Register Webview Provider
    const provider = new AntigravityViewProvider(context.extensionUri);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(AntigravityViewProvider.viewType, provider)
    );

    // 2. Start Backend (Python)
    startBackend(context);

    // 3. Register Command
    context.subscriptions.push(
        vscode.commands.registerCommand('antigravity.startVoice', () => {
            vscode.commands.executeCommand('workbench.view.extension.antigravity-sidebar');
        })
    );
}

function startBackend(context: vscode.ExtensionContext) {
    const backendPath = path.join(context.extensionUri.fsPath, 'backend');
    const distPath = path.join(backendPath, 'dist');
    // Target the specific binary
    const exeName = process.platform === 'win32' ? 'antigravity-engine.exe' : 'antigravity-engine';
    const exePath = path.join(distPath, exeName);

    console.log(`Spawning backend binary: ${exePath}`);

    // Important: CWD must be where the exe is, so it finds 'skills' folder next to it.
    backendProcess = spawn(exePath, [], {
        cwd: distPath
    });

    backendProcess.stdout?.on('data', (data) => {
        console.log(`Backend [INFO]: ${data}`);
    });

    backendProcess.stderr?.on('data', (data) => {
        console.error(`Backend [ERR]: ${data}`);
    });
}

function stopBackend() {
    if (backendProcess) {
        backendProcess.kill();
        backendProcess = null;
    }
}

export function deactivate() {
    stopBackend();
}

class AntigravityViewProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'antigravity.view';

    constructor(
        private readonly _extensionUri: vscode.Uri,
    ) { }

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [
                this._extensionUri
            ]
        };

        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
    }

    private _getHtmlForWebview(webview: vscode.Webview) {
        // Production: Serve static files from 'frontend/dist'
        const distPath = vscode.Uri.joinPath(this._extensionUri, 'frontend', 'dist');
        const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(distPath, 'assets', 'index.js'));
        // Note: Vite usually bundles CSS into JS or separate file. 
        // With our config, it should be assets/index.css if we named it right, but standard vite might hash it.
        // We will assume the JS loads the CSS or simple link.
        // Let's rely on finding any .css in the assets folder if possible, or just the main one.
        // For now, let's try to load index.css.
        const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(distPath, 'assets', 'index.css'));

        return `<!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; script-src ${webview.cspSource} 'unsafe-inline'; connect-src http://localhost:8000;">
                <title>Antigravity</title>
                <script type="module" crossorigin src="${scriptUri}"></script>
                <link rel="stylesheet" crossorigin href="${styleUri}">
            </head>
            <body>
                <div id="root"></div>
            </body>
            </html>`;
    }
}
