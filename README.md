# Karunya Jayakumar — Personal Portfolio Website

A modern, responsive personal portfolio built with **HTML5, CSS3, and Vanilla JavaScript**, featuring a premium dark navy/black/purple glassmorphism aesthetic, smooth scroll animations, interactive project filtering and modals, a printable resume template, and a working contact form.

## File Structure

```text
karunya_portfolio/
├── index.html                    # Semantic HTML5 with SEO metadata & all 9 sections
├── css/
│   ├── style.css                 # Core dark glassmorphism design system & responsive layouts
│   └── animations.css            # Ambient motions, scroll reveals & reduced-motion support
├── js/
│   ├── data.js                   # Editable profile config, resume path & project GitHub URLs
│   └── main.js                   # Modular UI interactions (nav, filter, modals, form, copy)
├── assets/
│   ├── images/                   # Profile placeholder & project visual banners
│   └── resume-placeholder.html   # Editable ATS-friendly resume template (Print → Save as PDF)
└── README.md
```

## Quick Customization Guide

1. **Education details**: In `index.html` under `#education`, replace the bracketed placeholders for Degree, Department, College Name, and Graduation Year.
2. **Simplilearn certificates & Achievement dates**: Replace the `[Editable Placeholder]` fields inside `#certifications` and `#achievements`.
3. **Project GitHub URLs**: Open `js/data.js` and paste your real repository links into each project's `githubUrl` field.
4. **Profile photo & project screenshots**: Replace the files in `assets/images/` (`profile-placeholder.jpg`, `project-study-planner.jpg`, `project-bus-tracker.jpg`, `project-truthlens-ai.jpg`) using the same filenames or update paths in `index.html` and `js/data.js`.
5. **PDF Resume**: Save your finalized PDF as `assets/Karunya_Jayakumar_Resume.pdf`, then set `resumePdfPath: 'assets/Karunya_Jayakumar_Resume.pdf'` in `js/data.js`.

## Running Locally

You can open `index.html` directly in any modern browser, or serve it locally with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

This static site can be deployed for free in minutes on **GitHub Pages** (`https://karunyajayakumar08.github.io`), **Netlify**, or **Vercel**.
