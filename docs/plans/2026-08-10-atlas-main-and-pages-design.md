# Atlas main branch and publishing design

## Goal

Make the Vinext/React research Atlas the public homepage, preserve the previous single-file technology tree at `/legacy/`, and keep every Atlas route available from the GitHub Pages project URL.

## Architecture

- Keep the Vinext application as the source of truth.
- Use the normal Worker build for OpenAI Sites hosting.
- Add a GitHub Pages build mode using Vinext's static export support.
- Apply the repository subpath only during the Pages build so links and assets work below `/process-industry-multimodal-roadmap`.
- Export the finite dynamic route sets from their existing `generateStaticParams` functions.
- Move the old standalone `index.html` into `public/legacy/index.html` and link it from the Atlas navigation.

## Publishing

The Pages workflow installs pinned dependencies, runs the static export build, uploads only the generated export directory, and deploys it on pushes to `main`. The existing Sites project remains available for the normal Worker build and hosting path.

## Verification

Validate the normal production build, rendered homepage content, static export output, nested route output, repository-subpath asset/link generation, and the preserved legacy page.
