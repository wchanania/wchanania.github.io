# willchanania.com

Will Chanania's personal site: a static Next.js site on GitHub Pages, plus one small cloud function for the chat.

- `content/career.json`, `content/projects.json`: the words. The pages, the resume and the assistant all read from these, so edit a fact once.
- `lib/content.ts`: intro, featured projects, tools and education.
- `lib/prompt.ts`: the assistant's instructions. It only knows what's on the site.
- `lib/triage.ts`: rules for the log triage demo.
- `lib/spam.ts`: rules that stop sales pitches in the contact form. The form also uses hCaptcha, which only blocks bots if it's chosen as the Block Spam option at app.web3forms.com.
- `server/worker.ts`: Cloudflare Worker that holds the API key, limits use and streams Claude's answers.

## Run it

    npm ci
    npm run dev

## Deploy

Pushing to `main` builds and publishes the site with GitHub Actions. The function’s address is set in `.github/workflows/deploy.yml`.

The function runs on Cloudflare Workers and is set up by `wrangler.toml`. Connect this repository to a Worker named `personal-website-chat` in the Cloudflare dashboard, with no build command, and add the secret `ANTHROPIC_API_KEY` under Settings > Variables and Secrets. Or deploy it by hand:

    npx wrangler deploy
    npx wrangler secret put ANTHROPIC_API_KEY

`MODEL` in `wrangler.toml` can override the default model. Rate limits are set there too, but they're approximate, so also set a monthly spend limit in the Claude Console.
