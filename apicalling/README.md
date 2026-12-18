# API Calling

Fetching and displaying data from an API in React.

## Features
- Fetch data on component mount
- Loading state
- Error state
- Render the fetched list / details

## Concepts covered
- `useEffect` with an empty dependency array
- `fetch` / `axios` with `async/await`
- `try/catch/finally` for error handling
- Three states pattern: `data`, `loading`, `error`
- Cleanup / aborting requests with `AbortController`

## How to run
```bash
npm install
npm run dev   # or npm start
```

## Interview questions this covers
- Why can't `useEffect` callback be `async` directly?
- How do you avoid an infinite request loop?
- fetch vs axios?
- How do you cancel a request on unmount?
- How would you add retries or caching?

## Component split
`App` -> `UserList`, `UserCard`, `Loader`, `ErrorMessage`
Reusable custom hook idea: `useFetch(url)`