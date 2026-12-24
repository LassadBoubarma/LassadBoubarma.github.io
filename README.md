# Lassaad Boubarma Portfolio

Static portfolio with 13 project pages, three collections, About and a 404 page. The Personal collection retains its original /for-fun/ URL.

## Editing

Update profile.startDate and the project copy in content.mjs. Featured illustrations and the retrieval table live in featured.mjs. The featuredIds list, FORVIA internship and templates are in build.mjs. Edit the original dist/assets/style.css and dist/assets/app.js files, then run:

    node build.mjs
    python -m http.server 4173 --bind 127.0.0.1 --directory dist

Preview http://127.0.0.1:4173/ and check both desktop and mobile. Include generated HTML and fingerprinted assets with the source edits. There are no package dependencies for the site build.

## Content notes

Keep measured results tied to their source revisions. CloudOps AI reports one local run from README revision 2bc5035. LibrarianRAG reports search times from eval/results/ablation.json. The LibrarianRAG interface screenshot comes from reference/local-browser-preview.png in revision 745fe2b. The two WebP sizes of facade.jpg are prebuilt. Team outcomes and individual responsibilities are listed separately where known. The CV is a separate PDF in dist/assets and must be updated independently.

## Hosting

Preserve the Site identity in .openai/hosting.json. Updates should reuse the Sites source and deployment workflow, not create a replacement Site.
