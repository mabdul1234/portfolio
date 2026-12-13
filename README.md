# Mohammed Abdulmujeeb — portfolio

Next.js site with a TinaCMS editor at `/admin`.

## Editing content (no code)
Go to `https://<your-site>/admin`, log in with Tina Cloud, and edit:
- **Home page & contact**: name, intro, headshot, resume PDF, links
- **Projects**: title, summary (wrap numbers in `**double asterisks**` to highlight them), cover, gallery, PDFs, case study
- **Timeline**: entries with start/end months (`YYYY-MM`) and a photo. Overlapping dates stack automatically.

Saving commits to GitHub; Vercel redeploys in about a minute.

## Local development
```
npm install
npm run dev        # site + editor at http://localhost:3000/admin
```

## Deploy (Vercel)
Build command: `npm run build`. Add env vars `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN` from Tina Cloud to turn on the editor; without them the site still deploys.

Name animation: BlurText from React Bits (reactbits.dev).
