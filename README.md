# Jia Wei Lwee

The source for [jiaweilwee.com](https://jiaweilwee.com/). The site is built with Astro, with writing and worked project examples stored as Markdown under `src/content/`.

## Preview locally

With Node.js 24 and pnpm 11.25.0, run:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` to produce the static site in `dist/`. Use `pnpm preview` to serve that build locally.

## GitHub Pages launch

The existing Pages site for this repository serves the root of `main`. When the site is ready to launch, change **Settings → Pages → Source** to **GitHub Actions** and keep the existing custom domain, `jiaweilwee.com`. Merging to `main` triggers the first deployment. **Actions → GitHub Pages → Run workflow** can also deploy `main` after the source is switched.

The workflow builds pull requests for review and deploys only from `main`. After the first deployment, check the custom domain and HTTPS, and enable **Enforce HTTPS** in the Pages settings.

## Editorial review

The launch draft includes one article and two worked examples with synthetic data. The résumé page is a public-facing summary. Confirm any additional metrics and check the article in Jia Wei’s voice before launch.

## Article cover

Generated with the built-in image tool and optimized as `public/images/ai-human-analogy.jpg`.

<details>
<summary>Generation prompt</summary>

Photorealistic editorial art for a personal website essay about understanding AI with a human analogy. A single classical human head in profile, facing right, sculpted from warm ivory limestone with tactile fine grain, alongside three or four thin layered limestone forms that gently step back behind the head like pages of an archive. Small brushed brass pin details suggest connections. Quiet sculptural still life on a deep espresso brown monochrome studio backdrop with warm directional museum lighting from the left, beautiful subtle shadow and darkness on the edges. Wide landscape composition, art fills the central safe area so it can crop to a slightly wider cover; maintain large clean margins and intact head silhouette. Contemporary design journal, spare, thoughtful, elevated, detailed photo, no words, no signage, no logos, no robots, no futuristic interface.

</details>
