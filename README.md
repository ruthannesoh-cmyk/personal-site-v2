# Ruthanne Soh

A static personal site built with Astro, TypeScript, Tailwind CSS, and Markdown/MDX. Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Publishing content

Add a Markdown or MDX file under `src/content/projects/` or `src/content/writing/`. Its filename sets the URL. Both collections require `title` and `summary`. Projects also require `kind`, and accept `order` and `featured`. Writing entries require a `date` in YYYY-MM-DD format.

Use MDX for embedded figures, charts, or demonstrations. Add Astro’s React integration when an interactive component needs it, and hydrate that component on its own page.

Place only publication-approved JSON in `public/data/`. Astro copies everything there into the public build. Keep unpublished research and credentials outside the repository. Add links to those JSON files using Astro’s base URL to support GitHub Pages project paths.

## GitHub Pages

The Pages workflow checks the source and publishes the static build in `dist/`. In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**, and configure `ruthannesoh.com` as the custom domain. Astro uses the domain root for links and assets. Verify ownership through GitHub, add the Pages DNS records at the domain's DNS provider, and enable **Enforce HTTPS** once the certificate is ready.

[GitHub Pages custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
