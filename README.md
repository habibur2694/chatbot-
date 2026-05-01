# Study AI Chatbot - Vercel Ready

HTML, CSS, JavaScript and a Vercel serverless API route দিয়ে বানানো study-related AI chatbot.

## Files

- `index.html` - chatbot UI
- `style.css` - responsive design
- `script.js` - frontend chat logic
- `api/chat.js` - secure backend API route for OpenAI
- `package.json` - Vercel project config

## Local Run

```bash
npm install
npx vercel dev
```

Then open the local URL shown in terminal.

## Vercel Deploy

1. Upload this project to GitHub.
2. Go to Vercel and import the GitHub repo.
3. In Vercel Project Settings > Environment Variables, add:

```txt
OPENAI_API_KEY=your_openai_api_key_here
```

Optional:

```txt
OPENAI_MODEL=gpt-4o-mini
```

4. Redeploy the project.

## Important

Never put your API key in `script.js`, `index.html`, or any frontend file. Keep it only in Vercel Environment Variables.
