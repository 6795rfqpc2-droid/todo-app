# TodoSimple

A minimal web app to manage a todo list: add items, mark them as done, and delete them. Data is saved in the browser using `localStorage` (no server and no account required).

## Features

- Add a task (up to 200 characters, leading/trailing spaces trimmed)
- Check/uncheck to mark a task as completed or active again
- Delete a task
- Task counter and an empty-list message
- Local persistence under the `todosimple-tasks` key

## Requirements

- A modern browser (Chrome, Firefox, Edge, Safari)
- Optional: [Node.js](https://nodejs.org/) if you prefer running a small static HTTP server

## Run the app

### Option 1 — Open locally

Open `index.html` in your browser (double-click or drag & drop into a browser window).

> **Note:** depending on the browser, opening the file directly (`file://`) can restrict some APIs. If something doesn’t work, use option 2.

### Option 2 — Static server

From the project root:

```bash
npx --yes serve .
```

Then open the URL printed in the terminal (often `http://localhost:3000`).

Alternative with Python 3:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Project structure

| File         | Purpose                                 |
| ------------ | ---------------------------------------- |
| `index.html` | Page structure and UI text               |
| `styles.css` | Styling                                  |
| `app.js`     | Logic: form handling, list, persistence  |

## Tech

- Plain HTML, CSS, and JavaScript (no framework)
- Storage: `localStorage` (JSON); IDs generated with `crypto.randomUUID()` when available

## License

Personal project — choose and add a license that fits your needs.
