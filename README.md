# Retail Segments: Online Retail Customer Segmentation (K-Means)

A working web app built from the `AI2_Customer_Segmentation` notebook and the UI/UX screens.
Real model, real data (UCI Online Retail), real backend: nothing is mocked.

```
Browser (static/ HTML+CSS+JS)  ──fetch──▶  Flask API (app.py)  ──▶  artifacts/model.joblib
        Home · Analyze · Results                                      (scaler + K-Means + Decision Tree)
```

## Run it

```bash
pip install -r requirements.txt
python app.py            # open http://localhost:5000
```
(or `./run.sh`, which installs, trains if needed, and starts the app).
The trained model is already in `artifacts/`, so it starts immediately.

### Re-train from the raw data (optional)
```bash
# put Online_Retail.xlsx in data/
python train_model.py    # ~1 minute; rewrites artifacts/
```

### Tests
```bash
python -m unittest discover -s tests -v
```

### Deploy
`Procfile` is included: `gunicorn app:app` works on Render / Railway / Heroku.

## What the model does (same as the notebook)
1. **Clean**: drop duplicates, missing CustomerID, cancelled invoices (`C…`), `Quantity ≤ 0`, `UnitPrice ≤ 0`
   → 541,909 rows → **392,692**.
2. **Customer features**: TotalSpent, TotalQuantity, TotalOrders, AvgOrderValue → **4,338 customers**.
3. **Log1p + StandardScaler**, fitted on the 80% train split only (no leakage).
4. **K-Means**, K chosen by Silhouette (Elbow data also saved) → **K = 2**, silhouette **0.420** on unseen test customers
   (baseline median split: 0.394).
5. **Segments**: High-Value (42% of customers, 89% of revenue) and Low-Value (58% / 11%).
6. **Decision Tree** (depth 3) explains the assignment, accuracy 98.8% vs 57.0% baseline.

## API
| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | service/model status |
| GET | `/api/overview` | Home page numbers + 420-point scatter sample |
| GET | `/api/results` | Results page: K table, baseline, business value, segment table |
| POST | `/api/segment` | segment one customer |

`POST /api/segment`
```json
{ "totalSpent": 2500, "totalQuantity": 1400, "totalOrders": 6 }
```
→ `200` with segment, reason, comparison with the segment average, revenue tiles,
recommended products and marketing actions. Average order value is computed on the server (`totalSpent / totalOrders`).

Invalid input → `422 { "error": "validation_error", "fields": { "totalOrders": "…" } }`.
Rules (identical in the browser and on the server): all fields required · numbers only ·
spending > £0 and ≤ £300,000 · quantity and orders whole numbers ≥ 1 · orders ≤ quantity.

## UI states implemented
Home · Analyze (empty, validation errors, loading spinner, High-Value result, Low-Value result,
server/network error with *Try again* / *Back to form*, "No result yet") · Results · mobile layout (390 px, hamburger menu).

## Front end: Segmenta visual language
`static/` was rebuilt in the visual language of the Segmenta landing page (https://segmenta-gamma.vercel.app):
soft mint canvas, Inter type with tight tracking, big hero headline, indigo primary buttons with the inset
highlight, rounded panels, and a 3D donut with labelled segment chips.

* **Donut is data, not a picture.** `drawDonut()` builds the SVG from `GET /api/results` (segment shares and
  customer counts) and `GET /api/overview` (total customers). The slice angles, the chips (`High-Value 42%`,
  `Low-Value 58%`) and the centre number all come from the trained model, so retraining with a different K
  redraws a different chart.
* **Dark mode** — header toggle, `[data-theme="dark"]` token set, saved in `localStorage`, first visit follows
  `prefers-color-scheme`. Applied before first paint so there is no flash.
* **Arabic** — header toggle switches to `dir="rtl"` with Noto Sans Arabic and a full translation of the
  interface (hero, form, validation messages, results page). Sentences that come from the model
  (`description`, `why`, product names, marketing actions) stay English and are isolated with `dir="auto"`,
  because the API returns them in English only.
* **Fonts are local** — `static/fonts/inter-latin.woff2` and `noto-sans-arabic.woff2` (SIL OFL), so the app has
  no CDN or network dependency.
* Still one file each, no build step, no framework: `index.html`, `styles.css`, `app.js`.

## Project layout
```
app.py            Flask backend + validation + prediction
train_model.py    full pipeline, writes artifacts/
artifacts/        model.joblib, metrics.json, customer_segments.csv
static/           index.html, styles.css, app.js, fonts/ (no build step, no CDN)
tests/            API tests
```

## Notes
* `model.joblib` was saved with scikit-learn 1.9; if you use a different major version and get a load warning,
  just run `python train_model.py` to regenerate it.
* The "Why?" sentence uses the Decision Tree's first split (≈ £850 total spending). If the tree and K-Means disagree
  for a borderline customer, the app says so instead of inventing a reason. K-Means always decides the segment.
* Recency (purchase date) is not used, as in the notebook.
