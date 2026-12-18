# Syllabus Library (GitHub Pages)

Put PDF/Word syllabus files in the `syllabus/` folder. On every push to `main`,
GitHub builds the site, creates the file list automatically, and publishes it.

## One-time setup
1. Create a GitHub repo and upload everything in this folder (keep the `.github` folder).
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Open the **Actions** tab and wait for "Deploy syllabus site" to finish (green tick).
4. Your site: `https://<your-username>.github.io/<repo-name>/`

## Adding or removing a syllabus
- Add: open the `syllabus` folder on github.com → **Add file → Upload files** → Commit.
- Remove: open the file → trash icon → Commit.
- The site updates in about a minute. File name = the title students see.

## Notes
- Public: anyone with the link (or the file URL) can download. Fine for syllabus, not for private documents.
- Limits: 100 MB per file, keep the repo reasonably small.
- Private repos need a paid GitHub plan to use Pages; use a public repo.
