# MertensiaOS website

The MertensiaOS site uses Next.js, Fumadocs and a static export for GitHub
Pages. Search runs in the browser against the index generated during the build.

## Develop locally

Use Node.js 24 or later and the pnpm version in `package.json`. Clone
[the OS repository](https://github.com/MertensiaOS/MertensiaOS) beside this
checkout, then run:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Set `MERTENSIA_OS_PATH` to preview an OS worktree
elsewhere. The site imports content at startup, so restart `pnpm dev` after
editing the upstream Markdown. Run `pnpm build` to generate the production
site in `out/`.

## Edit the docs

Write OS guides in `MertensiaOS/docs/` so code and docs can be reviewed and
merged together. Start each Markdown guide with a level-one heading and use
relative links between files so they also work on GitHub. The website build
imports the guides, creates navigation and rewrites links for the published
routes. Each guide links back to its source on GitHub for edits.

Edit the landing page and presentation here. The importer also reuses the
OS project's Quiet Bloom artwork and Figtree font, including its license.

## Publish

In this repository's GitHub Pages settings, select **GitHub Actions** as the
source. The Pages workflow builds website PRs and deploys from the website's
`main` branch. It also checks out the OS repository's `main` on an hourly
schedule and supports manual runs for immediate publication. Each run records
the OS revision it used. The organization site is served at the domain root.
