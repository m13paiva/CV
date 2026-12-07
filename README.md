# Manuel Paiva de Almeida — Interactive Web CV & Portfolio

Comprehensive, interactive online CV uniting **Bioinformatics & Omics Engineering** and **Health & Clinical Data Science**, built as a zero-dependency static site ready for **GitHub Pages**.

## Features

- **Background Co-expression Network Decals:** Uses true-alpha WebP corner decals (`assets/decals/left_corner_decal.webp` & `right_bottom_corner.webp`) derived from Rice2Net's global *Oryza sativa* co-expression topology, with light/dark mode adaptation and subtle parallax.
- **Integrated Experience Visual Galleries:** Interactive tabbed figures and click-to-zoom lightbox embedded directly inside **Professional Experience** for **Rice2Net**, **HULK**, and the **HIV-1 Profile HMM Classifier**.
- **Direct 1-Page PDF Download:** Downloads the unified "All Work" 1-page PDF CV (`assets/cv/Manuel_Almeida_CV.pdf`).
- **Searchable Technical Stack & Citation Copy:** Live filter across tools and packages plus one-click copy for email, CLI commands, APA citation, and BibTeX.

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

## Deploying to GitHub Pages

Live URL once pushed to `git@github.com:m13paiva/CV.git`: **https://m13paiva.github.io/CV/**

```bash
git push -u origin main
```

In GitHub → **Settings → Pages**, set **Source** to **GitHub Actions** (uses `.github/workflows/deploy.yml`) or **Deploy from a branch** (`main` / `/ (root)`).
