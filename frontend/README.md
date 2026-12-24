# MovieScope — Frontend

This branch contains the first UI/UX and frontend milestone for the Movie & TV Series Explorer assignment.

## Run locally

Open `index.html` in a browser. No build step is required. The interface uses plain HTML, CSS and JavaScript. Lucide icons and Google Fonts are loaded from their public CDNs.

## What is included

- Responsive dark cinema-inspired dashboard.
- Sidebar navigation for Overview, Discover, Watchlist, Watched, Favorites and Insights.
- Summary cards and a featured-title hero area.
- Reusable movie cards with rating, genre, year and poster.
- Search by title/genre and a genre selector.
- Movie/series filter chips.
- Interactive favorite and watched controls.
- Watchlist actions, collection counters, and a simple progress insight.
- Mobile sidebar and responsive card layouts.
- Inline code comments explaining the purpose of the main UI and JavaScript sections.

## Project structure

```
index.html
assets/
  css/
    style.css
  js/
    app.js
```

## Important integration note

The current catalogue and collection are **demo data held in the browser's JavaScript memory**. This milestone does not yet call OMDb or a Python backend, and changes are reset when the page is reloaded. The next integration step is to replace the demo catalogue with backend/API responses and persist personal lists through the project database.

## Branch and commits

All changes for this milestone are on `frontend-uiux`. The `main` branch was not edited.
