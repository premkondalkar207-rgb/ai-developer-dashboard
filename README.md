# My AI Developer Dashboard

A simple learning dashboard that tracks my progress through three courses:
Website Development, App Development, and AI Agent Development.

## How to Run It

Browsers need a local server to load the JavaScript modules, so
double-clicking `index.html` will not work.

1. Open a terminal in this project folder.
2. Run `python -m http.server 8000` (or `py -m http.server 8000`).
3. Open `http://localhost:8000` in your browser.
4. Press `Ctrl+C` in the terminal to stop the server.

## Project Structure

```
index.html        Page layout (structure only)
css/style.css     Colors, layout, and responsive design
js/data.js        Courses and lessons (edit this to change content)
js/storage.js     Saving and loading progress
js/app.js         Builds the page and handles button clicks
```

## Adding a Lesson

Open `js/data.js` and add a line inside a course's `lessons` list:

```js
{ id: "w6", title: "My New Lesson" }
```

Rules:
- Every `id` must be unique.
- Never rename or reuse an `id` that has already been used, because
  saved progress depends on it.

## Adding a Course

Add a new block to the `COURSES` list in `js/data.js`, with its own
`id`, `name`, `icon`, `description`, and `lessons`.

## Saved Progress

Progress is saved automatically in your browser (localStorage) under
the key `aiDashboard_v2`. The original key `aiDashboardCompleted` is kept
so your earlier progress can be recovered.
