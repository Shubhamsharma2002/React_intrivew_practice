# Local Storage

Persisting React state in the browser so data survives a page refresh.

## Features
- Save data to `localStorage`
- Load saved data when the app starts
- Update storage whenever state changes
- Clear stored data

## Concepts covered
- `localStorage.setItem / getItem / removeItem`
- `JSON.stringify` and `JSON.parse`
- `useEffect` with a dependency array to sync state and storage
- Lazy initial state: `useState(() => ...)`
- Safe parsing (handling `null` / invalid JSON)

## How to run
```bash
npm install
npm run dev   # or npm start
```

## Interview questions this covers
- localStorage vs sessionStorage vs cookies?
- Why stringify before storing?
- Why use lazy initialization for state?
- What are the size limits and security concerns? (never store sensitive tokens carelessly)

## Component split
Reusable custom hook idea: `useLocalStorage(key, initialValue)`