# ProjectOps — SAP Project Tracking System

An enterprise-style project portfolio workspace with a responsive Fiori-inspired interface and the original SAPUI5/Fiori Elements + SAP CAP application.

## Run the portfolio demo

Open [docs/index.html](docs/index.html) locally, or serve it with any static server:

```bash
python -m http.server 8080 --directory docs
```

Open http://localhost:8080. This mode uses clearly labeled fictional sample records, persists changes in browser localStorage, and requires no credentials or database. Use the browser's site-data controls to reset the demo. It is not a production system.

## Run against SAP CAP

Use Node.js 22, as required by the original package.

```bash
npm ci
npm start
```

Open the CAP welcome page at http://localhost:4004 and follow the original SAPUI5 app link and select **Open ProjectOps workspace** in the dashboard. Alternatively, append `cockpit/index.html?mode=live` to the app directory URL (typically http://localhost:4004/projecttracking.projecttracking/cockpit/index.html?mode=live when served by the UI5 plugin). The new cockpit requests the existing same-origin `/odata/v4/project/` entities. It never substitutes demo data for failed live requests. The original Fiori application, OData service, CDS schema, SQLite seeds and SAP BTP/HANA configuration remain in the repository.

## Features

- Executive portfolio KPIs calculated from project and cost records (including genuine zero values).
- Responsive navigation, light/dark theme, mobile layout, accessibility labels and print stylesheet.
- Searchable project register, project create/edit, financial comparisons and profitability report.
- Resource directory with allocation records, change request create/review and risk register.
- Rule-based service recommendations (not a trained machine-learning model).
- CSV exports with spreadsheet-formula neutralization.
- Separate demo and live data modes; explicit API error states.
- No third-party CDN or build dependency for the standalone cockpit.

## Architecture

| Path | Purpose |
| --- | --- |
| `docs/` | Standalone demo website suitable for GitHub Pages |
| `app/projecttracking/webapp/cockpit/` | Matching cockpit for same-origin SAP CAP/OData access |
| `app/projecttracking/webapp/` | Original SAPUI5 and Fiori Elements application |
| `srv/` | CAP OData service and business rules |
| `db/` | CDS entities and seed data |
| `tests/projectops.test.cjs` | Node unit tests for calculation, validation and export helpers |

The two cockpit copies should remain identical. The original application is available separately, without overwriting generated deployment artifacts.

## Publish a public demo

In repository Settings → Pages, choose Deploy from a branch, select `main` and `/docs`, then Save. GitHub Pages serves the static demo only; live CAP requires a separate running server. Publication is not automatic until Pages is configured.

## Verify locally

```bash
node --check docs/app.js
node --check docs/core.js
node --test tests/projectops.test.cjs
```

Manually test mobile navigation, filtering, create/edit forms, refresh, CSV export and persistence. With CAP running, verify the same-origin OData GET/POST/PATCH requests and deployed UI5 plugin path.

## Production considerations

The existing CAP service and cloud deployment need a separate security review, authentication/authorization configuration, real data validation, currency normalization, integration testing and deployment verification. The cockpit displays monetary values in source units; do not aggregate mixed currencies for production reporting. Local demo changes do not sync to SAP. Existing generated router/dist artifacts must be rebuilt for deployment. This is an independent portfolio project, not an official SAP product.

## Author

Nipun Agarwal · [GitHub](https://github.com/Nipun33333)
