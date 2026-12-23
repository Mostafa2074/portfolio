# AI Engineer Portfolio (Next.js)

Next.js 15 (App Router) + TypeScript + Framer Motion. No CSS framework.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit your content

Everything lives in `data/site.ts`: your email and links, the project list (with honest statuses), and the stack.
The animated hero is `components/RagTrace.tsx` (change the question, chunks, and answer at the top of the file).

## Deploy

**GitHub Pages (free link: `https://<username>.github.io/<repo>/`)**

1. Create a GitHub repo and push this project to the `main` branch.
2. In the repo: Settings > Pages > Source: **GitHub Actions**.
3. Push again (or run the workflow from the Actions tab). The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

Name the repo `<username>.github.io` if you want the link to be just `https://<username>.github.io/`.

**Vercel** also works: import the repo, no environment variables needed.
