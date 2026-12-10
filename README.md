# Jia Wei Lwee

The source for [jiaweilwee.com](https://jiaweilwee.com/). The site is built with Astro, with writing and worked project examples stored as Markdown under `src/content/`.

## Preview locally

With Node.js 24 and pnpm 11.25.0, run:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` to produce the static site in `dist/`. Use `pnpm preview` to serve that build locally.

## Add a project

Add a Markdown file under `src/content/projects/` with `title`, `description`, and `order` in its frontmatter. Put the short write-up in the body and set `repository` to the public GitHub project URL to show the repository link on the project page. Use `synthetic: true` for worked examples that use synthetic data.

## GitHub Pages launch

The existing Pages site for this repository serves the root of `main`. When the site is ready to launch, change **Settings → Pages → Source** to **GitHub Actions** and keep the existing custom domain, `jiaweilwee.com`. Merging to `main` triggers the first deployment. **Actions → GitHub Pages → Run workflow** can also deploy `main` after the source is switched.

The workflow builds pull requests for review and deploys only from `main`. After the first deployment, check the custom domain and HTTPS, and enable **Enforce HTTPS** in the Pages settings.

## Editorial review

The launch draft includes one article and two worked examples with synthetic data. The résumé page is a public-facing summary. Confirm any additional metrics and check the article in Jia Wei’s voice before launch.
