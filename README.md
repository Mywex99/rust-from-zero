# Rust from zero

A web app that helps people learn Rust as their first programming language.

- `docs/curriculum.md` — the planned lesson path (11 modules, about 48 hours).
- `prototype/index.html` — the site: a book-style page with a chapter sidebar. Each lesson has an
  explanation, an editable example with a Run button (via the Rust Playground API), an exercise,
  a quiz and a fix-the-code blank. Open it in a browser; no build step. Progress is saved in localStorage.
- `prototype/lessons/mNN.js` — the lesson text and code, one file per module (all 34 lessons).
  Each file pushes lesson objects onto `window.LESSONS`; the page sorts them by number.
