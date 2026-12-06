# Chilled Gaming Directory

Static site for GitHub Pages. No build step.

| File | What it does |
| --- | --- |
| `index.html` | The whole site, including the Admin editor |
| `logo.png` | Logo used in the page and browser tab |
| `links.json` | Categories, links and the optional `watch` list. The Admin panel edits this |
| `free.json` | Free Steam games, refreshed by a GitHub Action every 3 hours |
| `status.json` | Steam check result, refreshed by a GitHub Action every 10 minutes |
| `scripts/` | The two scripts those Actions run |
| `.github/workflows/` | The two Action schedules |

## Setup
1. Upload everything to a new GitHub repo, keeping the `.github` folder.
2. Settings > Pages: deploy from branch `main`, folder `/ (root)`.
3. Settings > Actions > General > Workflow permissions: Read and write.
4. Actions tab: run "Update free Steam games" and "Check service status" once each.
5. Settings > Developer settings > Fine-grained tokens: one token, this repo only, Contents: Read and write.
6. Open the site, click Admin in the footer, enter your username, repo name and token.

Free game data from GamerPower (https://www.gamerpower.com).
