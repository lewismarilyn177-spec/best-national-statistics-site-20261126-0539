![make.fun competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)
![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/lewismarilyn177-spec/best-national-statistics-site-20261126-0539/rank.svg)
![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/lewismarilyn177-spec/best-national-statistics-site-20261126-0539/reward.svg)

# NusaData — Indonesia Statistics Atlas

An original national statistics site for **Indonesia**, built for the make.fun bounty
[Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539).

- 7 linked pages: overview dashboard, population, economy, health, education, environment, sources & methodology
- Hand-rolled SVG charts (line, bar, donut) with hover tooltips and clickable series toggles
- Real, sourced figures — every number names its source and year (BPS, World Bank, WHO/UNICEF, ministries)
- Fully self-contained static site under `app/` — no network requests, no framework, tiny first load
- Works on desktop and phone

## Run

```
node serve.ts          # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes the entry (app/, screenshots/, dossier.json)
```

Licensed MIT.
