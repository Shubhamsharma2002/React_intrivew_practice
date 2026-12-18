# Pagination

Displaying large lists in pages.

## Features
- Show a fixed number of items per page
- Next / Previous buttons
- Clickable page numbers
- Disable buttons on first / last page

## Concepts covered
- Page state with `useState`
- Slicing data: `start = (page - 1) * limit`, `data.slice(start, start + limit)`
- Total pages: `Math.ceil(total / limit)`
- Derived values instead of extra state
- Client-side vs server-side pagination

## How to run
```bash
npm install
npm run dev   # or npm start
```

## Interview questions this covers
- Client-side vs server-side pagination?
- Pagination vs infinite scroll?
- How do you reset to page 1 when a filter or search changes?
- How do you handle the last page with fewer items?

## Component split
`App` -> `ItemList`, `Pagination`