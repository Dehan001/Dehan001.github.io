# Farhan Noor Dehan · ফারহান নূর দিহান

A bilingual academic portfolio. Visitors can slice an illustrated protein-density surface, change the context around a word, explore four research projects, search publications, and download the public CV. The pages, fonts, artwork, CV and thesis are bundled locally. No accounts, API keys, databases, third-party scripts or package installs are needed to run the site.

## Preview and publish

1. Extract the ZIP. Open **dist/index.html** to preview it on your computer. For a local server, run `python -m http.server 8000 --directory dist` from the extracted folder, then visit <http://localhost:8000>.
2. To publish at **dehan001.github.io**, back up the existing repository or use a new branch. Copy the **contents** of the extracted folder to the repository root, including **.github/workflows/publish.yaml**. Do not upload the ZIP itself, create an extra enclosing folder, or replace the repository’s Git history. Replace the old Hugo deployment workflow; keep only one workflow that publishes this site.
3. On GitHub, go to **Settings → Pages → Build and deployment → Source → GitHub Actions**. Push or merge your changes to **main**. The included workflow builds and checks the site and then deploys only **dist/**. If you use a different default branch, change it in the workflow. Check the **Actions** tab to see when deployment finishes.

Already have static hosting? You can upload just the **contents of dist/** to its web root, including **.nojekyll**. For a different Pages address or a custom domain, update **person.url** in the data file (keep the trailing slash); for a custom domain also retain the existing DNS settings and copy its **CNAME** into **site/**.

## Where to make changes

| To change… | Edit… |
| --- | --- |
| Name, Bangla spelling, email, profiles, papers, projects, conference notes or CV details | **data/portfolio.mjs**. Keep papers newest first and add a source for every record. |
| Color combination and space between the two names | At the top of **site/style.css**, change `--paper` (near-white), `--ink` (navy), `--cobalt` (links and buttons), `--orange` (accent), or `--name-gap` (vertical gap). |
| Homepage wording, page layout, publication citations and web CV | **scripts/build.mjs** |
| Research explorer and project artwork | **scripts/atlas-art.mjs** for illustrated geometry; **scripts/lens.mjs** for controls and labels; **site/app.js** for interactions and sentence examples. |
| Portrait or downloadable PDFs | **site/media/farhan-dehan.jpg**, **site/uploads/Farhan_Noor_Dehan_CV.pdf**, **site/uploads/thesis.pdf** |
| English/Bangla header for your own LaTeX CV | **extras/cv-header.tex**, including the Portfolio link |

After an edit, run `node scripts/build.mjs` and `node scripts/check.mjs` from the project root (Node 20+). **dist/** is generated: make lasting edits in the source files above. The included prebuilt site runs without Node.

**Refreshing the downloadable CV:** The site build copies the bundled PDF; it does not recreate it when you edit the web CV. Replace the PDF yourself, or regenerate the three-page edition from the same data using Python 3, ReportLab and Pillow with RAQM support for Bangla. Run `python -m pip install reportlab pillow`, then `python scripts/make-public-cv.py`, then rebuild with Node. Check all pages after edits. The public edition lists only the university email.

## Content and sources

Content reviewed **December 5, 2026**. The publication index and CV separate nine published records (including poster papers), one first-author **accepted** ASONAM full paper, and one **preprint**. Each has its own source link. The ASONAM entry links to the author’s talk and the lab announcement rather than guessing a proceedings DOI. The small language-model paper distinguishes its first-online date from its proceedings year.

The three **Field notes** link to Farhan’s own conference posts on LinkedIn. The interactive graphic and example sentences are illustrations, not experimental measurements or excerpts from study participants. Profile links include [LinkedIn](https://www.linkedin.com/in/farhan-noor-dehan-6554ba21a/), [Google Scholar](https://scholar.google.com/citations?user=neAnNCwAAAAJ&hl=en) and [DBLP](https://dblp.org/pid/392/5767.html). The website does not scrape these services or claim a live citation count.

The font license is in **site/media/font-license.txt**. The original personal CV, unused theme files, build caches and Git history are not included.
