# Paginated Data Table

Week 09 – Workshop 1 project. A React app that loads products from the [DummyJSON](https://dummyjson.com) API and shows them in a table **one page at a time**, with controls to move between pages and change how many rows are shown.

- **Repository:** https://github.com/kersy-merissa/paginated-data-table
- **Live demo:** https://paginated-data-table.onrender.com

## Features

- Product table with ID, Title, Category, Price, Rating and Stock columns
- **Server-side pagination**: only the current page is fetched from the API, using `limit` and `skip`
- **Previous / Next buttons** that are disabled on the first and last page
- **Numbered page buttons** (up to 5 at a time, kept centred on the current page)
- **Rows-per-page selector** (5, 10 or 20). Changing it jumps back to page 1
- **Status line**, e.g. `Showing 11–20 of 194 · Page 2 of 20`
- **Loading state** while a page is being fetched
- **Error state** with a **Retry** button if the request fails
- **Empty state** when there are no products
- Responsive layout: the table scrolls sideways on small screens, and the controls stack vertically on mobile

## Tech stack

- [React 19](https://react.dev): components and state (`useState`, `useEffect`)
- [Vite](https://vite.dev): development server and build tool
- [Tailwind CSS v4](https://tailwindcss.com): styling
- [DummyJSON Products API](https://dummyjson.com/docs/products): data source

## How pagination works

The app stores the current `page` and `pageSize` in state. Each time one of them changes, `useEffect` fetches just that page from the API:

```js
// src/api.js
const skip = (page - 1) * pageSize;
fetch(`https://dummyjson.com/products?limit=${pageSize}&skip=${skip}&select=title,category,price,rating,stock`);
```

The API returns the products for that page plus the `total` number of products. From `total`, the controls work out:

```js
const totalPages = Math.ceil(total / pageSize);
const first = (page - 1) * pageSize + 1;    // first row number shown
const last = Math.min(page * pageSize, total); // last row number shown
```

A `cancelled` flag in the effect's cleanup makes sure that if the user clicks quickly between pages, an older, slower response can't overwrite the newer page.

## Getting started

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/kersy-merissa/paginated-data-table.git
cd paginated-data-table
npm install
npm run dev
```

Then open the link Vite prints in the terminal (usually http://localhost:5173).

To make a production build:

```bash
npm run build
```

## Project structure

```
paginated-data-table/
├── index.html                      # Page shell with the #app root
├── vite.config.js                  # Vite + React + Tailwind plugins
├── package.json
└── src/
    ├── main.jsx                    # Mounts the React app
    ├── App.jsx                     # Holds page/pageSize state and fetches data
    ├── api.js                      # getJSON helper and getProductsPage()
    ├── style.css                   # Imports Tailwind
    └── components/
        ├── PaginatedTable.jsx      # Table + loading, error and empty states
        └── PaginationControls.jsx  # Prev/Next, page numbers, rows-per-page
```

## What I learned

- How to paginate on the server with `limit` and `skip`, instead of loading all the data at once
- How to calculate total pages and the "Showing X–Y of Z" range from the API's `total`
- Using `useEffect` with dependencies (`page`, `pageSize`, `retryCount`) to refetch data automatically
- Handling loading, error and empty states so the user always knows what's happening
- Preventing race conditions with a cleanup function when requests finish out of order
- Splitting the UI into small, reusable components

## Author

Derrick Mugisha