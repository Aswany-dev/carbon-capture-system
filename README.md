# Smart Laboratory-Scale Carbon Capture & Real-Time Monitoring System

Interactive engineering showcase website for the **Pilot CO₂ Absorption System (Drawing No. A-001)** — built with clean HTML, CSS, and zero-dependency JavaScript for GitHub Pages.

## Key Features
- **Interactive 3D Prototype Explorer (Parts 1–8):** Drag to orbit 360°, zoom, toggle counter-current gas/solvent flow animation, and inspect verified dimensions and instrumentation for every subsystem.
- **CAD Blueprint A-001 Lightbox & Process Flow:** High-resolution orthographic/isometric drawing viewer paired with closed-loop liquid and counter-current gas flow breakdowns.
- **Verified Engineering Documentation:** Interactive tabs for Component Specifications (`50 cm × 7.5 cm ID` Borosilicate 3.3 column, `10 mm` Raschig rings, `26.5 L/min` gas flow), SS304 `40×40×2.0 mm` Metal Cut List, Mathematical Proofs, and Fabrication & Safety Checklist.
- **Full English / Arabic (`LTR` ↔ `RTL`) Toggle:** Instant bilingual switching with Arabic RTL typography and layout support.
- **Supervisors & Filterable Team Section:** Dedicated academic supervisors row and discipline-filterable team grid.

## How to Customize Your Team, University & Photos
1. Open [`js/project-data.js`](js/project-data.js).
2. Update `contact.email`, `hero.university`, `hero.department`, `team.supervisors`, and `team.members` in both the `en` and `ar` blocks.
3. To add member photos, place images in `assets/team/` (for example `assets/team/member-1.jpg`) and set each member's `photo` field to `'assets/team/member-1.jpg'`.

## Run Locally on Your PC
No build step or server installation is required — just clone or download this repository and open `index.html` in your browser (or run `python3 -m http.server 8000` in this folder).
