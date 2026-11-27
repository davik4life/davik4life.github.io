# Victor Adeshile: the reel

A dark, cinematic portfolio presented like a film.

- Opening title sequence (plays once per visit, skippable with any key or click)
- Projects are "scenes" in a reel that slides sideways as you scroll down (stacked on phones)
- Every scene opens a full-screen case study, with a shareable link: `yoursite/#scene/<id>`
- Experience shown as film credits, toolkit as an equipment list, contact as a post-credits scene
- Film grain, a cursor spotlight, and a live timecode that counts up as you scroll
- Zero dependencies, no build step. Respects reduced-motion settings.

## Editing content

**Only edit `data.js`.** Replace every line marked `// SAMPLE` with your own details.
Each project gets generated poster art; set `hue` (0 to 360) to choose its colour, or set
`image: "assets/your-screenshot.jpg"` to use a real screenshot instead.

Preview locally:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Free hosting on GitHub Pages

1. Create a repo named **`<your-username>.github.io`** (that becomes your URL).
2. Push this folder:
   ```bash
   git init && git add . && git commit -m "Roll film"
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
# Portfolio
