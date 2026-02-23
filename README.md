# Static Blog — SpaceCypher

Technical blog built with Next.js (App Router), statically exported for GitHub Pages.

## Structure

```
app/
├── layout.tsx                    # Root layout, header, footer
├── page.tsx                      # Homepage
├── globals.css                   # Dark design system
├── components/
│   └── CodeBlock.tsx             # Client-side copy-to-clipboard code block
└── execution-containment/
    └── page.tsx                  # Article page
```

## Development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # generates /out
```

## Deploy

Push to `main` branch — GitHub Actions automatically builds and deploys to GitHub Pages.

**Required GitHub setup:**
1. Go to repo Settings → Pages
2. Set Source to **GitHub Actions**
3. Push to `main`

## Live Site

`https://spacecypher.github.io` (after Pages is configured)
