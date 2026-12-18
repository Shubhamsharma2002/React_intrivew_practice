# Notes App

A small notes application combining state, forms and persistence.

## Features
- Create a note (title + content)
- Edit and delete notes
- Notes saved in `localStorage`
- (Optional) search notes by title

## Concepts covered
- CRUD with `useState`
- `useEffect` for persistence
- Unique ids for items
- Props and callbacks between components
- Search / filter derived from state (no extra state needed)

## How to run
```bash
npm install
npm run dev   # or npm start
```

## Interview questions this covers
- How do you generate unique ids?
- What is derived state and why avoid duplicating it?
- How do you structure state for a list of objects?
- Lifting state up vs keeping state local?

## Component split
`App` -> `NoteForm`, `NoteList`, `NoteCard`, `SearchBar`