# 🤖 Free AI Tools Directory

A modern, responsive, SEO-friendly directory website of the best free AI tools.
Built with **pure HTML, CSS and JavaScript** — no frameworks, no build steps, 100% free.

## 🚀 Deploy on Netlify (Free)

### Method 1 — Drag & Drop (Fastest, 2 minutes)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the whole `ai-tools-directory` folder onto the page
3. Done! Your site is live with a free `.netlify.app` URL

### Method 2 — GitHub + Netlify (Recommended)
1. Create a new GitHub repository (e.g. `ai-tools-directory`)
2. Upload these 4 files: `index.html`, `style.css`, `script.js`, `README.md`
3. On Netlify: **Add new site → Import from GitHub**
4. Select your repo → **Deploy**

## ✏️ How to add your own tools

Open `script.js` and find the `TOOLS` array. Add a new entry:

```js
{ name: "Tool Name", desc: "Short description here.", url: "https://example.com", category: "Writing", icon: "✍️", badge: "Free" },
```

**Categories available:** Writing, Image, Video, Coding, Productivity, Audio, Learning
(You can add your own — new categories appear automatically.)

## 💰 How to monetize

- **Affiliate links:** Replace `url` with your affiliate link (Canva, Notion, hosting...)
- **Ads:** Sign up for Google AdSense or Ezoic and paste the ad code in `index.html`
- **Newsletter:** Connect the form to Mailchimp / ConvertKit (free tier)
- **Digital product:** Add a "Download our AI Tools Checklist PDF" section

## 📈 SEO tips

- Submit your site to **Google Search Console**
- Create a `sitemap.xml` and submit it
- Add new tools regularly (Google loves fresh content)
- Share on Reddit, Pinterest, Facebook groups and Twitter
