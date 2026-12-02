# Personal site preferences

## Design

- Use the published [Lost in Romanisation write-up](public/projects/multilingual-llm-evaluation/lost-in-romanisation.html) as the primary visual reference. Carry through its warm off-white paper, dark ink, restrained teal accents, and fine dividers. Use Georgia for display headings and long-form reading, with system sans-serif for navigation and labels.
- Aim for a lightweight personal journal for research, projects, and writing. Use generous whitespace, readable line lengths, clear hierarchy, and simple layouts that stack on mobile. Keep keyboard focus visible and preserve accessible alternatives for charts and interactive figures.
- Keep the homepage centered on Ruthanne and the range of her work. Her name is the focal point. Leave the subtitle open until the copy is agreed. Put selected work lower on the page in a compact editorial list of linked titles and short descriptions. Give entries equal visual weight and use simple dividers.
- Use visuals when they explain the subject. Avoid stock imagery, generic gradients, oversized project covers, card-heavy layouts, and unnecessary animation.

## Content

- Keep Projects, Writing, and About easy to find. Use the existing About copy adapted from Ruthanne's previous site as the baseline. Keep the first-person voice and the “Off the page” section.
- Multilingual LLM Evaluation is the first project. *Lost in Romanisation* is its write-up and belongs on that project’s path. Preserve the approved HTML’s typography, charts, and interactive examples when updating its integration.
- Use Ruthanne’s supplied facts and approved research results. Keep drafts, unpublished data, private research records, and credentials out of Git and the public build. Keep any future illustrative test data clearly labelled and out of the published site.

## Implementation and hosting

- Keep the site statically deployable with Astro, TypeScript, Tailwind CSS, and Markdown or MDX. Reuse existing layouts and components. Add browser JavaScript only where an interaction needs it, and keep any React components scoped to those interactions.
- Put structured, publication-approved research data in separate static JSON files. The site needs no backend, database, authentication, API keys, paid services, or external CMS.
- Use GitHub Pages for this site at `ruthannesoh.com`. Keep this project separate from the existing Vercel site and the multilingual evaluation research repository. See the [README](README.md) for local development and deployment.
