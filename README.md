# Article Search

A small React application with a search box that filters a collection of
articles and **highlights the matching keyword or phrase** in the results.
Everything runs in the browser — there is no backend. The articles are stored
in a constant ([`src/data/articles.js`](src/data/articles.js)).

## How to run the application

**Prerequisite:** [Node.js](https://nodejs.org/) 18 or newer (this includes `npm`).

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open the URL Vite prints in your terminal — by default
<http://localhost:5173> — in your browser and start typing in the search box.

To create and preview an optimized production build instead:

```bash
npm run build     # outputs to dist/
npm run preview   # serves the built app locally
```

## Features

- 🔍 **Live search** — results update as you type (title, author, category, and body are all searched).
- ✨ **Highlighted matches** — every occurrence of the query is wrapped in a `<mark>` and visually highlighted.
- 🔡 **Case-insensitive** matching.
- 🛡️ **Safe matching** — special regex characters in the query (e.g. `node.js`, `c++`) are escaped and matched literally.
- 🧹 **Clear button** and an empty state when nothing matches.
- 📱 Responsive, accessible layout.

## Tech stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/) for the dev server and build

## How it works

The highlighting logic lives in
[`src/utils/highlight.jsx`](src/utils/highlight.jsx). For a given piece of text
and the current query it:

1. Escapes any special regex characters in the query so it is matched literally.
2. Splits the text around every case-insensitive occurrence of the query using a
   capturing group, so the matched substrings are preserved.
3. Wraps each matching piece in a `<mark className="highlight">` element and
   returns an array of React nodes — no `dangerouslySetInnerHTML`, so it is safe
   from injection.

[`App.jsx`](src/App.jsx) keeps the query in state, filters the articles with
`useMemo`, and renders an [`ArticleCard`](src/components/ArticleCard.jsx) for
each match.

## Project structure

```
src/
├── components/
│   ├── ArticleCard.jsx   # Renders one article with highlighted text
│   └── SearchBar.jsx     # Controlled search input + clear button
├── data/
│   └── articles.js       # The static array of articles (the search corpus)
├── utils/
│   └── highlight.jsx     # Splits text and wraps matches in <mark>
├── App.jsx               # State, filtering, and layout
├── App.css               # Component styles
├── index.css             # Base/global styles
└── main.jsx              # React entry point
```
