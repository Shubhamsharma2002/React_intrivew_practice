# Form Handling

Practice for handling forms the React way.

## Features
- Controlled inputs (text, email, password, select, checkbox, radio)
- Single state object for multiple fields
- Validation with error messages
- Submit handling with `preventDefault`
- Reset form after submit

## Concepts covered
- Controlled vs uncontrolled components
- One generic `handleChange` using `name` and `e.target`
- Computed property names: `[e.target.name]: e.target.value`
- Validation on change / blur / submit

## How to run
```bash
npm install
npm run dev   # or npm start
```

## Interview questions this covers
- Controlled vs uncontrolled components?
- How do you handle many inputs with one handler?
- Where do you validate: on change or on submit?
- Why `e.preventDefault()`?

## Component split
`App` -> `Form`, `InputField`