# Similar Plugins — Cloudflare starter

A responsive static website starter for Similar Plugins. It is designed for Cloudflare Pages with a free `*.pages.dev` address.

## Current status

This package is a **starter prototype**, not a deployed or fully automated service.

Included:
- Responsive home page and navigation
- Searchable starter category directory
- Comparison methodology section
- Guides/update placeholders
- Local FAQ chatbot prototype (no external AI calls)
- Draft privacy and terms pages
- Owner contact address: `kyamanywaderick@gmail.com`

Not connected yet:
- Verified product database or scheduled source monitoring
- Live AI chatbot / LLM API
- Admin login and content approval CMS
- Social account APIs or automatic publishing
- Analytics and genuine-usage email notifications
- Newsletter/email delivery

No API keys, passwords, access tokens or payment details belong in this repository.

## Recommended deployment

1. Create or sign in to a Cloudflare account.
2. Create a GitHub repository named `similar-plugins-website`.
3. Upload the contents of this folder to the repository root.
4. In Cloudflare, open **Workers & Pages** and create a Pages project from the Git repository.
5. Select the repository and set:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: leave blank (or `exit 0` if the dashboard requires one)
   - Build output directory: `/` (repository root)
6. Deploy. Cloudflare will assign a `https://<project-name>.pages.dev` address.
7. Test the site on desktop and mobile before sharing it.

Git-connected deployments rebuild when approved code changes are pushed. Preview deployments should be used to review changes before production.

## Next implementation stages

### Stage 1 — verified directory
Create a database schema for products, publishers, categories, official URLs, evidence type, source date, last-checked date, compatibility status, pricing evidence and editorial status. Seed only records that have been checked against authoritative sources.

### Stage 2 — secure visitor chatbot
Connect a server-side Worker endpoint to an authorized AI provider. Keep credentials in Cloudflare secrets, never browser JavaScript. Restrict retrieval to approved directory records and website pages. Return citations/links and a clear “I don't know” fallback. Add abuse controls, rate limits, logging minimization and deletion/retention rules.

### Stage 3 — content workflow
Add an authenticated admin area with role-based access. Generate drafts from verified sources, include source URLs and checked dates, and require human approval before publishing. Do not expose admin functions without authentication and authorization.

### Stage 4 — social publishing
Connect only accounts the owner controls. Use official APIs or approved scheduling providers. Start with draft-only mode and enable scheduled publishing only after explicit authorization and platform-specific review.

### Stage 5 — analytics and email alerts
Choose a privacy-conscious analytics provider and configure consent where required. Define “real usage” as a verified visitor action, excluding owner tests, bots and crawlers. Connect a transactional email provider, verify the sender, store credentials as server-side secrets, and test alerts before enabling them.


### Directory safety policy
The directory must not list, recommend, compare, or link to tools intended to facilitate access to weapons, dangerous substances, gambling, or other age-restricted or harmful activities. Apply category exclusions and moderation before any product record is published. Keep discovery focused on safe, legitimate productivity, education, creativity, accessibility and business workflows.

## Legal and operational launch checklist

- Complete and review privacy notice and terms for applicable jurisdictions.
- Assess Uganda data protection registration and compliance requirements.
- Add a cookie/consent mechanism if non-essential cookies or tracking are used.
- Publish retention, contact, correction and privacy-request processes.
- Add clear affiliate/sponsored disclosures if monetization is introduced.
- Test accessibility, mobile layouts, broken links, prompt injection and abuse.
- Keep a manual pause switch for chatbot and publishing integrations.
- Donations and payment collection are intentionally not included.

## Project structure

```text
similar-plugins-cloudflare-starter/
├── index.html
├── privacy.html
├── terms.html
├── assets/
│   ├── app.js
│   └── styles.css
└── README.md
```
