# Mansur Iman portfolio

1. Edit `src/config.js` (WhatsApp number, email, photo, GitHub username, posts).
2. `npm install` then `npm run dev` to preview at http://localhost:5173

## Contact form
1. Create a free account at https://resend.com with the email where you want to receive briefs.
2. Create an API key.
3. Copy `.env.example` to `.env` and fill in both values. `CONTACT_TO` must be your Resend account email.
4. Restart `npm run dev`.

## Deploy on Cloudflare Pages
Push to GitHub, create a Pages project from the repo, then set:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

In the Pages project, add `RESEND_API_KEY` (as a secret) and `CONTACT_TO` under Settings > Variables and Secrets, then redeploy.
