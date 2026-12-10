# One Monokai Theme

A cross between Monokai and One Dark: Monokai's punchy syntax colors on One Dark's soft charcoal background.

<p align="center">
  <a href="https://github.com/acekyd/made-in-nigeria"><img alt="made in nigeria" src="https://img.shields.io/badge/made%20in-nigeria-008751.svg?style=flat-square"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=azemoh.one-monokai"><img alt="Version" src="https://vsmarketplacebadges.dev/version/azemoh.one-monokai.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=azemoh.one-monokai"><img alt="Installs" src="https://vsmarketplacebadges.dev/installs/azemoh.one-monokai.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=azemoh.one-monokai"><img alt="Ratings" src="https://vsmarketplacebadges.dev/rating/azemoh.one-monokai.svg"></a>
  <a href="https://open-vsx.org/extension/azemoh/one-monokai"><img alt="Open VSX" src="https://img.shields.io/open-vsx/v/azemoh/one-monokai?label=open%20vsx"></a>
  <a href="https://github.com/azemoh/vscode-one-monokai"><img alt="GitHub stars" src="https://img.shields.io/github/stars/azemoh/vscode-one-monokai.svg?style=social&label=Star&maxAge=2592000"></a>
</p>

![One Monokai with TypeScript in VS Code](hero.png)

## Install

**VS Code:** press `Ctrl+P` (`Cmd+P` on macOS) and run

```
ext install azemoh.one-monokai
```

or search for "One Monokai" in the Extensions view.

**VSCodium, Cursor and other editors that use Open VSX:** install it from [open-vsx.org](https://open-vsx.org/extension/azemoh/one-monokai) or search for "One Monokai" in the editor's Extensions view.

Then open the command palette, run **Preferences: Color Theme** and pick **One Monokai**.

Prefer the look from before 0.6.0? Pick **One Monokai Classic** instead. It has the older workbench colors and no semantic highlighting.

## Palette

| Role | Color |
| --- | --- |
| Keywords, `this` and `self` | `#e06c75` |
| Strings | `#e5c07b` |
| Functions | `#98c379` |
| Classes | `#61afef` |
| Types and constants | `#56b6c2` |
| Numbers | `#c678dd` |
| Parameters | `#d19a66` |
| Comments | `#676f7d` |
| Text | `#abb2bf` on `#282c34` |

[colors.scss](colors.scss) shows how each One Dark color maps to its One Monokai role.

## What's covered

- **Semantic highlighting** is on, so parameters, constants, classes and functions keep their color wherever they're used. One Monokai Classic leaves it off.
- **Languages** tuned beyond the defaults: TypeScript and JavaScript, Python (with Pylance), CSS, SCSS and Less, ERB, JSON, Markdown, AsciiDoc, diffs, and Dockerfiles with the Container Tools extension.
- **The whole workbench**: sidebar, tabs (including the Modern UI), panel, command palette, peek view, notifications, source control gutter, bracket pair colors and inlay hints.

## Contributing

Found a token with the wrong color? [Open an issue](https://github.com/azemoh/vscode-one-monokai/issues) with the language, a code sample and a screenshot. Run **Developer: Inspect Editor Tokens and Scopes** on the token and include its scopes if you can.

## More

- [Changelog](CHANGELOG.md)
- Prefer the original palette? Try [One Dark Theme](https://marketplace.visualstudio.com/items?itemName=azemoh.theme-onedark).
- [MIT License](LICENSE)
