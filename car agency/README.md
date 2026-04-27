# Car-vroom — Static Car Rental Site

A pure HTML/CSS/JS car rental website. No build step, deployable directly to GitHub Pages.

## Run locally

`fetch()` requires HTTP, so don't open `index.html` via `file://`. Use any static server, for example:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. Settings → Pages → Source: `Deploy from a branch` → branch `main` (root).
3. Visit `https://<user>.github.io/<repo>/`.

## Files

- `index.html` — home (hero + featured cars)
- `cars.html` — catalog with search/filter/sort
- `car.html` — details + booking modal (uses `?id=`)
- `contact.html` — contact info + form
- `style.css`, `script.js`
- `cars.json` — data source

To add a car, append an object to `cars.json` with a unique `id`.
