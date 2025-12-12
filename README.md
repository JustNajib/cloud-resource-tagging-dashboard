# Cloud Resource Tagging Dashboard (minimal)

Two apps:
- **server/**: Express API implementing v1 tag policy and summary.
- **web/**: Vite + React + Chart.js minimal UI.

## Tag Policy (v1)
**Required**
- `Owner` – team or role (non-empty)
- `Project` – workload name
- `Environment` – `dev | test | prod`
- `CostCenter` – numeric or short code

**Optional (tracked)**
- `Application`
- `DataSensitivity` – `public | internal | protected`
- `ExpiryDate` – ISO date (YYYY-MM-DD)

### Validation
- Missing/empty required tag → non-compliant
- Invalid `Environment` value → non-compliant
- Summary aggregates monthly cost by environment and cost center.

## Dev
1) Install deps:
   - Root: `npm i`
   - Server: `cd server && npm i`
   - Web: `cd ../web && npm i`
2) Run both:
   - From root: `npm run dev`
   - API: http://localhost:4000
   - Web: Vite will print a URL (usually http://localhost:5173)

## Endpoints
- `GET /api/health`
- `GET /api/resources` – mocked resources
- `GET /api/summary` – coverage %, cost by env and cost center
