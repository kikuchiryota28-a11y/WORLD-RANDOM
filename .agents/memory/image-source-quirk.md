---
name: Stable image sources
description: Image query endpoints can fail in the preview environment; direct CDN asset URLs are safer for app hero imagery.
---

Query-based Unsplash source URLs returned HTTP 503 during preview verification, while direct Pexels and Unsplash CDN asset URLs returned HTTP 200.

**Why:** A broken hero image undermines the primary WORLD RANDOM experience and is easy to miss while viewing the welcome screen.

**How to apply:** Prefer reviewed, direct static image URLs for destination data. Validate a representative sample and separately audit city-to-image accuracy before publishing.