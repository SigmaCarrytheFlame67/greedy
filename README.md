# Greedy

A daily estimation game. Drag a range around your guess: the tighter the range, the more points, but miss and you get nothing.

Plain static site: no build step, no server.

## Files

- `index.html`: the game
- `questions.js`: the daily question packs
- `settings.js`: AdSense IDs (empty = no ads load)
- `privacy.html`: privacy policy (AdSense requires one)

## Hosting (free)

Cloudflare Pages: connect this repo, framework preset "None", build command empty, output directory `/`.

## Ads

1. Apply to AdSense with your site's URL (usually needs a custom domain).
2. Once approved, put your publisher ID and ad unit ID in `settings.js`.
3. Add an `ads.txt` file at the site root with the line AdSense gives you, e.g.
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
