# GitHub Pages — Vanguard Applications Developer Site

## Deployment

This folder (`developer-site/`) is the root of the GitHub Pages site.

**Publish from:** `main` branch → `/ (root)` **or** `docs/` folder (rename this dir to `docs/` if the whole repo root is used for GitHub Pages).

Alternatively, point GitHub Pages at the `developer-site/` subdirectory if your repo allows it via a custom GitHub Actions workflow.

### Recommended setup (GitHub Actions)

```yaml
# .github/workflows/pages.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
    paths:
      - 'developer-site/**'
jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: developer-site/
      - id: deployment
        uses: actions/deploy-pages@v4
```
