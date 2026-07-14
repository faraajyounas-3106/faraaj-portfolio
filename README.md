# Faraaj Younas — Portfolio

A dark, high-contrast portfolio built around a "Silicon to Semantics" visual
signature — a circuit trace that pulses like a neural signal — tying together
systems programming and AI software engineering. Vanilla HTML/CSS/JS +
GSAP/ScrollTrigger for animation, no build step required.

## Run locally (no Docker)

Just open `index.html` in a browser, or serve it with any static server:

```bash
python3 -m http.server 8000 --directory .
# visit http://localhost:8000
```

## Run with Docker (recommended)

```bash
docker compose up --build -d
# visit http://localhost:8080
```

To stop:

```bash
docker compose down
```

## Replacing the placeholder photo

Open `index.html`, find the block commented `DRAG-AND-DROP PHOTO SLOT`
inside the hero section, delete the `<div class="portrait-placeholder">…</div>`
element, and replace it with:

```html
<img src="assets/img/faraaj.jpg" alt="Faraaj Younas" class="portrait-img">
```

Drop your photo into `assets/img/faraaj.jpg` (800×1000px minimum, portrait
orientation, well-lit, recommended). The frame, gradient border, and hover
ring are already styled to fit any image you drop in.

## Wiring up the contact form

`assets/js/main.js` currently simulates a form submission (for demo/animation
purposes only — nothing is actually sent anywhere). To make it functional,
swap the `setTimeout` block in the `contact-form` submit handler for a real
POST to a service like Formspree, Getform, or your own serverless endpoint.

## Structure

```
├── index.html
├── nginx.conf            # served by the container
├── Dockerfile
├── docker-compose.yml
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/               # drop your portrait here
```

## Notes

- All animations respect `prefers-reduced-motion`.
- Cursor spotlight / magnetic buttons / tilt cards are disabled automatically
  on touch devices (`pointer: coarse`).
- Project data (summaries, tech stack, repo links) lives in the
  `PROJECT_DATA` object at the top of `main.js` — edit there to add or
  change projects without touching the HTML.
