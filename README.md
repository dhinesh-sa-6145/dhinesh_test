# dhinesh_test

Basic recursive function demo using jQuery.

## How to run

Open `index.html` in a browser. The page loads jQuery from a CDN.

## What it does

`js/recursive.js` defines `walkList($list, depth)`:

1. For each `<li>` in the current list, log its label and depth.
2. If that item has a nested `<ul>`, call `walkList` again with `depth + 1`.

That is a basic recursive walk of a nested jQuery collection.
