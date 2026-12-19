# Cardiac Arrhythmia Analysis | پلتفرم تحلیل آریتمی قلبی

Persian RTL research interface for binary arrhythmia classification using IBM SPSS Modeler 18 C5.0 PMML. Live sliders, animated score ring, decision path, batch CSV and evaluation charts. No backend required. Optional Vazirmatn CDN font.

## Run and publish
Open `index.html` in a browser. For GitHub Pages, upload the contents of this folder to the repository root, then choose Settings → Pages → Deploy from a branch → main → / (root).

## Model evaluation
Calculated locally using the original full-precision `arrhythmia.csv` inputs, matched by patient_id to the `Partition` and exported predictions in `predictions.csv`. The browser inference engine was run on all records. Metrics and ROC use only the 2_Testing partition. See `reports/metrics.json`. Raw data and row-level predictions are deliberately excluded from public release. The PMML copyright notice is retained.

Reproduce using Node.js: `node tools/evaluate.cjs /path/to/arrhythmia.csv /path/to/predictions.csv`. To rebuild the compiled model: `python tools/rebuild.py`. Run `node tests/verify.cjs` for structural and boundary checks.

## Limitations
Educational research only, not a medical device. No independent clinical validation or cross-validation claimed. The ECG is an illustration, not a recorded or reconstructed ECG. Leaf scores are not calibrated clinical probabilities. Missing inputs are rejected. Slider ranges and color thresholds are UI choices, not clinical thresholds.
