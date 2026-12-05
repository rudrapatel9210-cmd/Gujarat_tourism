# Gujarat Tourism Missing Images & Quality Audit Report

## Missing Destination Images Summary

- **Total Database Destinations:** 72 (9 categories x 8 destinations)
- **Available Verified Destination Photos:** 72 / 72 destinations matched (73 / 73 files in `F:\Tour\Picture\`)
- **Missing Destinations:** 0
- **Unassigned / Unused Photos in `Picture/`:** 0

| Destination Category | Total Destinations | Available Photos | Missing Photos |
|---|---|---|---|
| Heritage Sites | 8 | 8 (+1 secondary gallery photo) | 0 |
| Religious Sites | 8 | 8 | 0 |
| Flora & Fauna | 8 | 8 | 0 |
| Beaches | 8 | 8 | 0 |
| Sanctuaries | 8 | 8 | 0 |
| Weekend Getaways | 8 | 8 | 0 |
| Museums | 8 | 8 | 0 |
| Wellness Tourism | 8 | 8 | 0 |
| Indus Valley Civilization | 8 | 8 | 0 |
| **Total** | **72** | **72 destinations (73 photos)** | **0** |

## Missing Image Fallback & Placeholder Architecture

Even with 0 missing assets currently, every image display path enforces safe fallback handling so no unrelated or non-Gujarat photo is ever shown:

- **Placeholder Asset:** [placeholder.svg](file:///f:/Tour/frontend/public/assets/destinations/placeholder.svg) (`/assets/destinations/placeholder.svg`, styled to match the Gujarat Tourism navy & saffron/gold theme)
- **Centralized Constant:** `MISSING_DESTINATION_IMAGE_PLACEHOLDER` exported from [destination-images.ts](file:///f:/Tour/frontend/src/app/core/constants/destination-images.ts)
- **Live Fallback Check Result:** Replacing a rendered card image `src` with `/assets/destinations/non-existent-test-image.jpg` automatically swapped to `/assets/destinations/placeholder.svg` (`naturalWidth: 800`) via its one-shot `(error)` handler.

### Workflow to Upgrade or Replace Any Photo Later

1. Place the replacement `.jpg` inside `F:\Tour\Picture\`.
2. From `F:\Tour`, run `node backend/scripts/syncDestinationImages.js` to refresh `frontend/public/assets/destinations/` and regenerate `destination-images.ts`.
3. Re-run `npm --prefix frontend run build` or refresh the dev server.

## Visual & Resolution Notes (Non-Blocking Recommendations)

All 73 photos in `F:\Tour\Picture\` are verified and render without broken requests (`broken: 0`). The items below have lower resolution (< 700 px width), portrait orientation, or archival graphic framing and could be upgraded if higher-resolution wide photography is sourced later:

| Picture Filename | Dimensions | File Size | Observation |
|---|---|---|---|
| Aina Mahal.jpg | 480x640 | 81.2 KB | Portrait orientation |
| Calico Museum of Textiles.jpg | 600x400 | 66.1 KB | Width < 700 px |
| Desalpar (Gunthli).jpg | 650x431 | 38.6 KB | Width < 700 px |
| Dwarkadhish Temple.jpg | 652x434 | 65.5 KB | Width < 700 px |
| Khijadiya Bird Sanctuary.jpg | 825x826 | 105.7 KB | Portrait orientation |
| Kutch Desert Wildlife Sanctuary.jpg | 650x442 | 36.5 KB | Width < 700 px |
| Lothal.jpg | 584x389 | 30.7 KB | Width < 700 px |
| Porbandar Bird Sanctuary.jpg | 600x450 | 41.0 KB | Width < 700 px |
| Rani Ki Vav, Gujarat.jpg | 736x1104 | 173.0 KB | Portrait orientation |
| Rojdi.jpg | 400x466 | 15.5 KB | Portrait orientation |
| Somnath Beach.jpg | 595x446 | 40.2 KB | Width < 700 px |

Additional Phase 2 visual inspection observations:
- `Bhagatrav.jpg` (1513x860): Archaeological rim-sherd line drawing plate with a `5 cm` scale bar documented from Bhagatrav excavations.
- `Rojdi.jpg` (400x466): Black-and-white archival museum photograph of a Harappan ceramic storage jar from Rojdi.
- `Desalpar (Gunthli).jpg` (650x431): Archaeological trench photograph with a small expand icon at the top-right corner.
