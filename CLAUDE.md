# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A browser-based trivia bot for practicing JavaScript syntax. Visitors chat with the bot directly in the page.

## Stack

- Pure HTML / CSS / vanilla JS — no build step, no framework
- `index.html` — shell and chat UI markup
- `style.css` — all styles (design matches keithhayden.net: black bg, white text, JetBrains Mono + Inter)
- `bot.js` — all bot logic; loaded as a plain `<script>` at the bottom of `index.html`

## Running

Open `index.html` directly in a browser, or serve locally:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Architecture

The UI is a terminal-style chat window. Key DOM elements `bot.js` should interact with:

| ID | Role |
|----|------|
| `chatWindow` | Scrollable message list — append message `<div>`s here |
| `inputForm`  | Form that fires on submit |
| `userInput`  | Text input the user types into |
| `scoreDisplay` | Text node showing `"correct / total"` |
| `scoreFill`  | `<div>` whose `style.width` is the score percentage |

### Message format

Each message is a `<div class="message [bot-message|user-message|correct|incorrect|question]">` containing:
- `<span class="message-prefix">` — label like `BOT >` or `YOU >`
- `<span class="message-text">` — the content

CSS classes `correct`, `incorrect`, and `question` change the color automatically.
