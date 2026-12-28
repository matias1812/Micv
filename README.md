# Matías Torres · Portfolio

Astro portfolio in Spanish and English. The navbar language and theme controls are persisted locally in the browser; the decorative WebGL background has no dependencies and respects reduced-motion preferences.

## Local development

Use Node.js 24.x.

```sh
npm ci
npm run dev
npm run build
```

The English and Spanish PDF downloads are served directly from `public/`. Existing certificate and blog images are stored locally to avoid expired remote URLs. Production uses the existing Vercel project.

## Browser smoke checks

After building, use Python with Playwright and PyMuPDF:

```sh
python -m pip install playwright pymupdf
python -m playwright install chromium
python tests/browser_smoke.py
```

Optionally specify a supported local Chromium path with `CHROMIUM_EXECUTABLE`. The test covers WebGL, both themes, both languages, the English PDF, navigation and responsive behavior.
