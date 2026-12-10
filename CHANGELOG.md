## Changelog
All notable changes to the "one-monokai" extension will be documented in this file.

### v1.3.0

- Text in the editor, Explorer, quick open, inputs and notifications is back to VS Code's brighter defaults, as before 0.6.0
- Brackets are back to VS Code's bright gold, orchid and blue
- **One Monokai Classic** now also has the workbench colors from before 0.6.0

### v1.2.0

- Add **One Monokai Classic**: the same theme with semantic highlighting off, so code looks the way it did before 1.0.0. Pick it in **Preferences: Color Theme**

### v1.1.0

- Outer brackets are orange instead of string gold, so a bracket next to a string stands out
- Whitespace dots are visible inside selections and on the current line
- Dockerfile with the Container Tools extension: arguments are no longer orange italic, and variables, base images and stage names have their own colors
- AsciiDoc headings, bold text, list markers and links match Markdown
- Color `constant.numeric.boolean` and `constant.numeric.null` (used by some extensions) like other built-in constants
- Also published to Open VSX

### v1.0.1

- Make the active tab easier to spot with VS Code's Modern UI (`workbench.experimental.modernUI`)

### v1.0.0

- Turn on semantic highlighting: parameters, constants, classes and functions keep their color wherever they are used, not only where they are declared. Turn it off with `"editor.semanticHighlighting.enabled": false`
- Built-in globals such as `Math`, `console` and `document` keep their existing colors
- Python with Pylance: `self` and `cls` stay pink, and built-in types and constants stay cyan

### v0.6.0

- Theme much more of the workbench: panel, tabs, focus borders, buttons, inputs, menus, command palette and command center, peek view, settings editor, breadcrumbs, notifications, sticky scroll, inlay hints and chat
- Source control colors for the editor gutter and file decorations
- Bracket pair colors from the theme palette
- CSS/SCSS/Less: units now match numbers, property values and other constants (named colors, font names, media types) are green and functions are cyan, as originally intended
- CSS custom properties and Less variables are colored where they are used, not only where they are declared
- Make search match highlights visible in Quick Open, the command palette and suggestions
- Make selections stand out from the current line highlight
- Status bar turns orange while debugging
- Keep button text readable on hover
- Fix unreadable bright magenta in the integrated terminal
- Remove token rules that no VS Code grammar uses
- Add the color theme `$schema` for validation while editing
- Stop packaging demo files, sources and the screenshot in the extension

### v0.5.2

- Theme `debugToolBar.background`
- Fix markdown code block colors

### v0.4.4

- Revert change to embedded ruby (erb) scope

### v0.4.3

- Revert change to JS readwrite scope
- Add specific readwrite variable scope for batchfile

### v0.4.2

- Specify readwrite variable scope

### v0.4.1

- Update git diff colors by [@waldyrious](https://github.com/waldyrious)
- Integrated terminal support

### v0.4.0

- Fix coloring for TypeScript template literal
- Fix string interpolation for Ruby, PHP and Elixir
- Disable italics on comments

### v0.3.6

- Increased comment brightness by [@jtlapp](https://github.com/jtlapp)
- Brighten active tab color by [@waldyrious](https://github.com/waldyrious)
- Add Made in Nigeria badge by [@hacktivist123](https://github.com/hacktivist123)

### v0.3.x

- Make white space visible for active editor line. by [@notgiorgi](https://github.com/notgiorgi)
- Convert to json syntax theme.
- [Added es6 template string support](https://github.com/azemoh/vscode-one-monokai/commit/5371773a8f3ffc022d34ffefec19cae4eafb2673) by [@notgiorgi](https://github.com/notgiorgi)
- Workbench themeing
- [Markdown Support](https://github.com/azemoh/vscode-one-monokai/pull/9) by [@davvidbaker](https://github.com/davvidbaker)

### v0.2.x

- Fix highlighting for method call and Class names.
- Proper highlight for JSX html tags.
- Increase support for default VSCode JS Grammar.

### v0.1.x

- Syntax highlight for embedded string.
- Syntax highlight for Logical operators (and, or).
- Syntax highlight for built-in functions.
- Syntax highlight for js "new" keyword.
- Stylesheet string variable.
- Stylesheet functions.
- Fix language variable highlight.
- Fix selection highlight.
- Highlight support variables.
- Improve Java Support
- Proper Jade string comments
