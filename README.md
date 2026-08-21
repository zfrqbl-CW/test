# Cloudways Next.js Template

A minimal [Next.js](https://nextjs.org/) starter you can deploy on [Cloudways](https://www.cloudways.com/) or any Node.js host.

Includes a Cloudways-branded sample home page so you can confirm the deploy worked, then replace it with your own site.

## Features

- Next.js (App Router) with TypeScript
- Cloudways-branded sample home page
- Health check at `/api/health`
- PM2 ecosystem config for persistent production runs
- `.htaccess.example` for Cloudways Apache → Node proxy routing
- Works on Cloudways, Vercel, Railway, Render, Fly.io, and local Node hosts

## Quick start (local)

```bash
git clone https://github.com/YOUR_USERNAME/cloudways-next-template.git
cd cloudways-next-template
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the Cloudways-branded sample home page.

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start local development server       |
| `npm run build` | Create an optimized production build |
| `npm start`     | Run the production server            |
| `npm run lint`  | Run ESLint                           |

| Endpoint        | Description                    |
| --------------- | ------------------------------ |
| `GET /`         | Cloudways-branded sample home  |
| `GET /api/health` | Health check (uptime / status) |

## Deploy on Cloudways

Cloudways runs Node.js apps as a **Custom Application** behind Apache. Only ports 80/443 are exposed publicly, so Apache proxies traffic to your app on an internal port (default `3000`).

### 1. Create a Cloudways application

1. Sign in to the [Cloudways dashboard](https://platform.cloudways.com/).
2. Create a server (DigitalOcean, AWS, etc.).
3. Add a new application — choose **Custom Application**.

### 2. Deploy your code

**Option A — Git deployment (recommended)**

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Cloudways: **Application Management → Deployment via Git**.
3. Add your repository URL and branch.
4. Set the deployment path to `public_html` (or your app root).
5. Pull/deploy.

**Option B — SSH / SFTP**

```bash
ssh master@YOUR_SERVER_IP
cd ~/applications/YOUR_APP/public_html
git clone https://github.com/YOUR_USERNAME/cloudways-next-template.git .
```

### 3. Install dependencies and build

```bash
cd ~/applications/YOUR_APP/public_html
npm install
cp .env.example .env
# Confirm HOST=127.0.0.1, PORT=3000, NODE_ENV=production
npm run build
```

Use Node 20+ on the server (`node -v`). Upgrade via Cloudways if needed.

### 4. Configure Apache proxy (.htaccess)

```bash
cp .htaccess.example .htaccess
```

If `mod_proxy` is not enabled, open a Cloudways support ticket and ask them to enable **Apache mod_proxy** for your application.

The proxy forwards public traffic (port 80/443) to `http://127.0.0.1:3000`.

### 5. Run with PM2

Cloudways does not auto-restart Node processes. Use PM2:

```bash
# One-time PM2 setup on Cloudways (if not already installed)
npm install pm2@latest -g

# Start the production server
npm run pm2:start -- --env production

# Persist across reboots
pm2 startup
pm2 save
```

Useful PM2 commands:

```bash
npm run pm2:logs      # View logs
npm run pm2:restart   # Restart after code/build changes
npm run pm2:stop      # Stop the process
pm2 status            # Check running apps
```

After pulling new code:

```bash
npm install
npm run build
npm run pm2:restart
```

### 6. Verify

Visit your Cloudways application URL. You should see the Cloudways-branded sample home page. Check `/api/health` for a JSON status response.

## Deploy elsewhere

This template is host-agnostic.

| Platform | Notes |
| -------- | ----- |
| **Vercel** | Connect the repo; defaults work out of the box |
| **Railway / Render / Fly.io** | Build: `npm run build`, start: `npm start` |
| **Docker / VPS** | Build, then `next start` (or use the PM2 config) |

## Project structure

```
.
├── public/                 # Static assets (logo, favicon, hero art)
├── src/app/
│   ├── api/health/         # Health check route
│   ├── globals.css         # Cloudways brand tokens
│   ├── layout.tsx          # Root layout + fonts
│   ├── page.module.css     # Home page styles
│   └── page.tsx            # Sample home page
├── ecosystem.config.cjs    # PM2 process config
├── .htaccess.example       # Apache → Node proxy for Cloudways
├── next.config.ts
└── package.json
```

## Customization

1. Edit `src/app/page.tsx` to replace the sample home page.
2. Add routes under `src/app/`.
3. Put images and other static files in `public/`.
4. Update site metadata in `src/app/layout.tsx`.

## Troubleshooting (Cloudways)

| Issue | Fix |
| ----- | --- |
| 503 / blank page | Confirm PM2 is running (`pm2 status`) and listening on `127.0.0.1:3000` |
| Proxy not working | Ensure `.htaccess` is in place and `mod_proxy` is enabled |
| Build fails on server | Use Node 20+ (`node -v`); free disk space if needed |
| Stale UI after deploy | Run `npm run build` then `npm run pm2:restart` |

## License

MIT — see [LICENSE](LICENSE).

## Contributing

PRs welcome. Fork, branch, and open a pull request.

---

**Use this repo as a GitHub template:** click **Use this template** on GitHub to create your own project from this starter.
