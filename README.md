# Goto Sublime

Open the current file or project root in Sublime Text from VS Code. Mirrors an Emacs setup that shells out to `subl`.

## Commands

| Command | Keybinding | Behavior |
| --- | --- | --- |
| Open File in Sublime Text (at cursor) | `opt+o` (`alt+o`) | Runs `subl file:line:col` with the cursor's exact position |
| Open Project Root in Sublime Text | `opt+shift+o` (`alt+shift+o`) | Runs `subl <workspace root>` (falls back to the active file's directory) |

Note for macOS: while an editor has focus, `opt+o` is intercepted by this extension, so typing "ø" via option-o will not work there.

## Settings

- `gotoSublime.path` (default `"subl"`): path to the Sublime Text CLI. GUI-launched VS Code often lacks `~/bin` on PATH, so set this to an absolute path, e.g.:

```json
"gotoSublime.path": "/Users/toeinriver/bin/subl"
```

## Build and install locally

```sh
npm install
npm run compile
npx vsce package
code --install-extension vscode-goto-sublime-0.0.1.vsix
```
