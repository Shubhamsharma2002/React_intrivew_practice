# Todo App

Classic interview problem: build a todo list with full CRUD.

## Features
- Add a todo
- Mark as complete / incomplete
- Edit a todo
- Delete a todo
- (Optional) filter: all / active / completed

## Concepts covered
- `useState` with arrays and objects (immutable updates)
- Rendering lists with `map` and unique `key`
- Conditional rendering
- Handling events (`onChange`, `onClick`, `onSubmit`)
- Lifting state up and passing handlers as props

## How to run
```bash
npm install
npm run dev   # or npm start
```

## Interview questions this covers
- Why do we need `key` in lists?
- Why not mutate state directly?
- How do you update one item in an array state?
- Controlled vs uncontrolled input?

## Component split
`App` -> `TodoInput`, `TodoList`, `TodoItem`