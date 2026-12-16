# Rust from zero

A web app that helps people learn Rust as their first programming language.

- `docs/curriculum.md` — the planned lesson path (11 modules, about 48 hours).
- `prototype/index.html` — a single-file clickable prototype laid out like a programming book:
  chapter sidebar, plain reading pages, and four sample lessons (1.1 What is a program?,
  2.1 Variables, 4.2 Ownership, 5.1 References). Each lesson has an explanation, a code example
  that opens in the Rust Playground, a quiz and a fix-the-code exercise.
  Open it in a browser; no build step. Progress is saved in localStorage.
