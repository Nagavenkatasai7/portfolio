# Deploying

The site is hosted on Vercel (project `portfolio`), connected to this GitHub repo.

- A push to `platform` deploys to production at `chennunagavenkatasai.com`.
- A push to any other branch, or a pull request, gets a preview deployment.
- Redirects and security headers live in `next.config.mjs`. `vercel.json` only
  pins the framework, because the project's own framework setting is blank.
- Secrets live in the Vercel project's environment variables (see `.env.example`):
  `OPENROUTER_API_KEY` for Ask + Job-fit, `HF_SPACE_URL` for the Finance-Llama demo.

## DNS

The domain's nameservers are on Cloudflare. Point it at Vercel with DNS-only
(grey-cloud) records:

| Type | Name | Value |
|---|---|---|
| A | `@` | `216.150.1.1` |
| A | `@` | `216.150.16.1` |
| CNAME | `www` | `2f39deefda51d70a.vercel-dns-017.com` |

These are the values Vercel recommends for this project (Domains page in the
Vercel dashboard). The older `76.76.21.21` / `cname.vercel-dns.com` also work.

The site used to run on a self-hosted Jetson behind a Cloudflare Tunnel. That
setup is retired: remove the tunnel's public hostnames for this domain.
