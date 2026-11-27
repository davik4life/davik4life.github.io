# Victor Adeshile: portfolio

A clean, fast personal portfolio with dark and light themes.

- Hero with live availability status, local time and a profile rendered as code
- At-a-glance stats calculated from your data
- Project grid with category filters; each project opens a detail view with a shareable link: `yoursite/#project/<id>`
- Experience timeline, skills and contact with one-click email copy
- Dark and light themes (follows the visitor's system setting), fully responsive, keyboard accessible
- Zero dependencies, no build step

## Editing content

**Only edit `data.js`.** Replace every line marked `// SAMPLE` with your own details.
Each project gets a generated preview; set `hue` (0 to 360) to choose its accent colour, or set
`image: "assets/your-screenshot.jpg"` to use a real screenshot instead.

Preview locally:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Free hosting on GitHub Pages

1. Create a repo named **`<your-username>.github.io`** (that becomes your URL).
2. Push this folder:
   ```bash
   git init && git add . && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings > Pages > Build and deployment**, choose **Deploy from a branch**, then **main** and **/(root)**, and save.
4. In a minute or two it is live at `https://<your-username>.github.io`.

## Moving to your own domain later

1. Add a file named `CNAME` (no extension) containing only your domain, e.g. `victoradeshile.com`.
2. At your domain registrar, add:
   - Four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record for `www` pointing to `<your-username>.github.io`
3. In **Settings > Pages**, enter the domain and tick **Enforce HTTPS** once it is available.

All paths in the site are relative, so nothing else needs to change.
