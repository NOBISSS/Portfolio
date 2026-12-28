# Parth Chauhan — Portfolio

A personal portfolio for full-stack development and graphic design. Built with React, Vite, Tailwind CSS and GSAP.

## Features

- Responsive home, work, projects, design gallery, blog, resume and contact pages
- Animated entrances, smooth desktop scrolling, card interactions and reduced-motion support
- Searchable navigation with Ctrl/Command + K
- MDX project and blog content, article reading controls and table of contents
- Prerendered HTML, canonical URLs, Open Graph, structured data, sitemap and robots.txt
- Optional Spotify listening status, Telegram contact delivery and Cloudflare Web Analytics

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env` for optional integrations. Keep your local environment file out of Git.

## Production build

```sh
npm run build
npm run test:production
npm start
```

The build generates the site in `dist/`. The Node server is available for local production previews. On Windows PowerShell, use `npm.cmd` if the npm PowerShell shim is unavailable.

## Deploy to Vercel

1. Import the repository into Vercel and select the Vite preset.
2. The included `vercel.json` sets the build command and output directory. Vercel also deploys the Node functions in `api/`.
3. Set `SITE_URL` to the final public origin, such as `https://your-domain.com`, in the project environment variables. Without it, the build uses Vercel's production domain when available.
4. Add any optional integration variables below and redeploy.
5. Check the deployed `/sitemap.xml`, `/robots.txt` and page source. Verify the final domain in Google Search Console and submit the sitemap.

Search indexing and ranking depend on Google and cannot be guaranteed.

## Optional integrations

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Preferred public origin for canonical URLs and the sitemap |
| `CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics site token |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token for contact delivery |
| `TELEGRAM_CHAT_ID` | Telegram destination chat |
| `SPOTIFY_ACCESS_TOKEN` | Current Spotify access token for recently played metadata |

Spotify access tokens expire. The current integration does not refresh them automatically. Without a token, the listening card uses the curated settings in `src/content/listening.js`. The contact form requires both Telegram values.

## Edit content

- Profile and social links — `src/content/profile.js`
- Experience and education — `src/content/experience.js`
- Projects — `src/content/projects/*.mdx`
- Blog posts — `src/content/blog/*.mdx`
- Gallery — `src/content/designs.js` and `public/design/`
- Resume — `public/resume.pdf`
- Navigation — `src/content/navigation.js`

The included blog article is a demo and is excluded from the sitemap. Remove it when you publish your own writing.

## License notices

Third-party notices are included in `public/third-party-notices.md` and `public/fonts/OFL.txt`.
