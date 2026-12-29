# RE AI BOT – OpenRouter starter

Cloudflare Worker starter for the Ranawaka Electronic AI group-bot project.

## Features in this starter
- OpenRouter Chat Completions integration using `openrouter/free`
- Funny-mode and serious-mode system prompts
- Serious-mode phrase detection (e.g. "ඇත්තටම", "serious", "විහිළු නැතුව")
- Commands: `/help`, `/channel`, `/rules`, `/about`
- `/health` and `/test-message` endpoints

## Important limitations
- This project is **not connected to WhatsApp** yet.
- GitHub + Cloudflare Workers alone do not add a bot to a WhatsApp group. A separate supported WhatsApp integration is needed.
- The official WhatsApp Business Platform does not provide general-purpose group-bot support. Unofficial WhatsApp Web automation can risk account restrictions and is not included.
- Moderation is only a placeholder and does not delete WhatsApp messages. Actual deletion requires a supported integration and suitable permissions.
- `openrouter/free` depends on current free-model availability, rate limits, and provider terms. Free does not mean unlimited or guaranteed uptime.

## Local setup
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Create a local `.dev.vars` file (this file is ignored by Git) with:
   ```
   OPENROUTER_API_KEY=your_key_here
   OPENROUTER_MODEL=openrouter/free
   ```
5. Run `npm run dev`.
6. Test `POST /test-message` with JSON:
   ```
   { "message": "අද මොකද වෙන්නේ?" }
   ```
   Try serious mode:
   ```
   { "message": "ඇත්තටම මේක පැහැදිලි කරන්න" }
   ```

## Cloudflare deployment
1. Run `npx wrangler login`.
2. Add the key as a Cloudflare secret:
   `npx wrangler secret put OPENROUTER_API_KEY`
3. Optional model override:
   `npx wrangler secret put OPENROUTER_MODEL`
   and enter a model slug supported by your OpenRouter account. The default is `openrouter/free`.
4. Run `npm run deploy`.

## Security
Never commit API keys, passwords, WhatsApp session files, or tokens to GitHub. Do not paste your API key into chat.
