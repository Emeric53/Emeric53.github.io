# Academic website

Run `pixi run start` for local development and `pixi run build` for a strict build.
GitHub Actions checks pull requests and publishes pushes to `main` through GitHub Pages. There is no separate branch-based deployment command.

## Updating publications

Edit `extra.publications` in `mkdocs.yml`. Each entry has a numeric `year`, `status` (normally `published`), title, authors, venue, detail, DOI and BibTeX. Keep the year out of `detail`; entries sort newest first. Non-published status is displayed explicitly.

Optional resources use `links`, for example:

```yaml
links:
  - label: Code
    url: https://github.com/owner/project
  - label: PDF
    url: https://example.org/paper.pdf
```

An empty `links: []` displays no resource row. Add only verified, public resources. CV can be added to `extra.links` once a current public file is available.

## Research content

Pages share `theme/main.html` and use navigation from `mkdocs.yml`. Page templates are in `theme/` and shared styles are in `docs/css/site.css`. Keep original research assets and their provenance when adding projects. Research, Publications and About have their own URLs. The original homepage section links (`/#research`, `/#publications`, and `/#about`) still lead to the corresponding homepage entries.
