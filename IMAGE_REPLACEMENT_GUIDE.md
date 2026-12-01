# Image Replacement Guide — TB AWARE

Every figure in this presentation uses a centralized image registry at [`src/data/imageRegistry.js`](src/data/imageRegistry.js).
Until you supply real medical photographs or illustrations, each slot displays a **custom scientifically labeled SVG fallback diagram** and an identifiable `[IMAGE: ...]` tag.

> **Classroom Tip:** Press **`H`** (or click **Tags: On / Clean** in the top-right corner) at any time to hide the `[IMAGE: ...]` placeholder tags during a live presentation while keeping the custom SVG diagrams visible.

---

## How to Replace Any Placeholder

1. Collect a high-resolution image from a reputable source (CDC PHIL, WHO, Wikimedia Commons, Radiopaedia, NIAID, or a medical textbook).
2. Save the image inside `public/image-assets/` using the suggested filename below (or any filename you prefer).
3. Open `src/data/imageRegistry.js`, find the matching key, and change `src: null` to:
   ```js
   src: '/image-assets/your-filename.png',
   ```
4. Optionally update `alt` or `caption` if your image requires specific attribution.
5. Rebuild or redeploy (`npm run build` / push to GitHub for automatic Vercel deployment).

---

## Complete 17-Placeholder Checklist & Search Terms

| # | Placeholder Tag | Suggested File Path | Recommended Search Term |
|---|---|---|---|
| 01 | `[IMAGE: HERO_LUNGS]` | `public/image-assets/hero-lungs.png` | `Human lungs anatomical medical illustration transparent background` |
| 02 | `[IMAGE: MYCOBACTERIUM_TUBERCULOSIS]` | `public/image-assets/mycobacterium-tuberculosis.jpg` | `Mycobacterium tuberculosis electron microscopy image` |
| 03 | `[IMAGE: RESPIRATORY_SYSTEM]` | `public/image-assets/respiratory-system.png` | `Human respiratory system anatomy labeled diagram` |
| 04 | `[IMAGE: ALVEOLI_STRUCTURE]` | `public/image-assets/alveoli-structure.png` | `Alveoli microscopic anatomical structure illustration` |
| 05 | `[IMAGE: ALVEOLAR_GAS_EXCHANGE]` | `public/image-assets/alveolar-gas-exchange.png` | `Alveolar capillary membrane oxygen carbon dioxide gas exchange diagram` |
| 06 | `[IMAGE: TB_PATHOGENESIS]` | `public/image-assets/tb-pathogenesis.png` | `Tuberculosis pathogenesis macrophage granuloma stages illustration` |
| 07 | `[IMAGE: GRANULOMA_HISTOLOGY]` | `public/image-assets/granuloma-histology.jpg` | `Caseating granuloma tuberculosis histopathology microscopy` |
| 08 | `[IMAGE: LATENT_VS_ACTIVE_TB]` | `public/image-assets/latent-vs-active-tb.png` | `Latent tuberculosis vs active tuberculosis granuloma lung diagram` |
| 09 | `[IMAGE: NORMAL_VS_TB_LUNGS]` | `public/image-assets/normal-vs-tb-lungs.png` | `Normal lung versus tuberculosis affected lung medical illustration` |
| 10 | `[IMAGE: TB_CHEST_XRAY]` | `public/image-assets/tb-chest-xray.jpg` | `Pulmonary tuberculosis chest radiograph upper lobe infiltrates` |
| 11 | `[IMAGE: TB_CAVITATION]` | `public/image-assets/tb-cavitation.jpg` | `Pulmonary tuberculosis cavitary lesion chest X-ray` |
| 12 | `[IMAGE: ZIEHL_NEELSEN_STAIN]` | `public/image-assets/ziehl-neelsen-stain.jpg` | `Ziehl Neelsen stain acid fast bacilli red microscopy` |
| 13 | `[IMAGE: GENEXPERT_MACHINE]` | `public/image-assets/genexpert-machine.jpg` | `GeneXpert MTB RIF diagnostic machine` |
| 14 | `[IMAGE: TB_DIAGNOSTIC_LAB]` | `public/image-assets/tb-diagnostic-lab.jpg` | `Tuberculosis sputum diagnostic laboratory testing` |
| 15 | `[IMAGE: TB_TREATMENT]` | `public/image-assets/tb-treatment.jpg` | `Tuberculosis treatment RIPE antibiotics medication` |
| 16 | `[IMAGE: BCG_VACCINATION]` | `public/image-assets/bcg-vaccination.jpg` | `BCG vaccination healthcare medical photograph` |
| 17 | `[IMAGE: TB_PREVENTION]` | `public/image-assets/tb-prevention.jpg` | `Tuberculosis prevention ventilation infection control healthcare` |
