# Acta Governance Kit 1.8.0 (`site-kit/` / `ACTA-FREE-100`)

![Acta Status: DRAFT_UNSEALED](https://img.shields.io/badge/Acta_Status-DRAFT__UNSEALED-6b7280)

**Maintainer:** Vantages Applied AI (`https://vantages.app`, `did:web:vantages.app`)
**Author:** Ioan Ciprian Popa | Managing Partner & Chief Compliance Architect, Vantages Applied AI
**License:** MIT

> Your AI can write. Only a human can publish.

---

## Overview

**Acta Governance Kit `1.8.0`** (`site-kit/`) provides portable Astro 7 pages (`/scan`, `/bot`, `/governance`, `/showcase`), deterministic Kumo/SVG badge components (`<SigilCard />`, `<ActaSealBadge />`), `src/lib/acta-kit.ts`, and `.emdash/acta-governance-seed.json` demo rows aligned with the canonical **Acta Governance Stack**: all **`5`** official EmDash Registry **Acta Governance Plugins** (`@vantages/acta-seals` `v1.10.4` `r_wrlaqngqttpwu6wv`, `@vantages/acta-radar` `v1.9.2` `r_sp75zncsdaea6rh5`, `@vantages/acta-steward` `v1.9.1` `r_ieznhgeueemaotfd`, `@vantages/acta-remix` `v1.9.0` `r_7l2mfthp4fus7pnx`, `@vantages/acta-calculators` `v1.9.0` `r_ent2fncidz5hik4m`), paired with **`2`** EmDash Registry companion plugins (**AI System Directory** `r_2oeji6rfeg7ovdex` `v0.8.1` across 12 EU AI Act sectors and 20 global jurisdictions, and **Governance Documentation** `r_2bzw2y6sgiq5c455` `v0.2.3` runbooks and FAQ accordions) plus **`1`** core forms extension (`@emdash-cms/plugin-forms`). All modules run identically across self-hosted Room, Chamber, and Enterprise portals cloned from `https://vantages.app/demos`.

### Living Passport Status Legend

- **Grey (`DRAFT_UNSEALED` / `SANDBOX_UNATTESTED`):** Local CI checks, self-hosted starter clones, or playground previews prior to Human Steward sign-off.
- **Green (`SEALED`):** Verified RFC 8785 cryptographic snapshot attested by an accredited Human Steward under Article 14 human oversight.
- **Red (`VOIDED_ON_DRIFT`):** Automatically self-revoked when underlying code or manifest digests drift without human re-review.

- **`Acta Gate`:** Free Starter governance check & AI agent anti-self-approval hold capability (Human Steward sign-off before publishing).
- **`Acta Seals`:** The official EmDash registry plugin (`@vantages/acta-seals`) and verifiable `RFC 8785` cryptographic evidence seals across the canonical 4-tier ladder (`1 EUR = 10 Cr`):
  1. `Acta CMS Starter` (`ACTA-FREE-100`, `0 EUR` / `100` trial `/scan` credits)
  2. `Acta CMS Room` (`FLASH_AUDIT_850`, `850 EUR` / `8,500 Credits` / 48h Evidence Review)
  3. `Acta CMS Chamber` (`PILOT_2485`, `2,485 EUR` / `24,850 Credits` / Accredited Partner practice desk)
  4. `Acta CMS Enterprise` (`ENTERPRISE_4985`, `4,985 EUR / year` / `49,850 Credits` / multi-branch fleet)

## Ask Your Agent (SEP-2640 Governance MCP)

Connect your coding assistant or governance agent directly to **`https://mcp.aiacts.app/mcp`** (`64` MCP skills: `60` Executable Governance Skills + `4` Core Notarial skills):

```json
{
  "mcpServers": {
    "vantages-acta": {
      "url": "https://mcp.aiacts.app/mcp"
    }
  }
}
```

Three starter prompts to run against your cloned `site-kit/` workspace:

1. **Gap Scan:** *"Connect to https://mcp.aiacts.app/mcp, inspect our Astro portal routes and .emdash/acta-governance-seed.json, and summarize any missing EU AI Act Annex III evidence items."*
2. **Cookbook Skill Dispatch:** *"Call SEP-2640 skills/list on https://mcp.aiacts.app/mcp and fetch the Article 14 human oversight skill matching our deployment."*
3. **Self-Revoking Seal Check:** *"Verify our RFC 8785 manifest digest and confirm whether our badge state should remain grey DRAFT_UNSEALED or be submitted for a 48h Evidence Review."*

## Deploy to Cloudflare Workers (Self-Hosted EmDash 1.8.0 + Acta Seals)

Self-host the open-source `site-kit/` directly on Cloudflare Workers with full D1, R2, Durable Objects, and V8 Isolate plugin sandbox bindings matching upstream EmDash (`docs.emdashcms.com/deployment/cloudflare/`):

1. **Declare Cloudflare Bindings (`wrangler.jsonc`):**
   - `DB`: Cloudflare D1 SQLite database (`emdash({ database: d1({ binding: "DB" }) })`).
   - `MEDIA`: Cloudflare R2 bucket for media assets (`storage: r2({ binding: "MEDIA" })`).
   - `EMDASH_ROOMS`: Durable Objects binding for co-editing rooms (`class_name: "EmDashRoom"` + `exports.EmDashRoom` SQLite DO).
   - `LOADER`: Cloudflare `worker_loaders` binding for isolated SandboxedPlugin execution (`sandboxRunner: sandbox()`).
   - `main`: `"./src/worker.ts"` re-exporting `{ EmDashWorker as default, EmDashRoom, EmDashRoomSite, PluginBridge }` from `@emdash-cms/cloudflare/worker`.
2. **Manage Zero-Secret Config via Varlock (`.env.schema`):**
   - Keep non-secret variables declared in `site-kit/.env.schema`.
   - Set runtime keys exclusively via Cloudflare Secrets (`pnpm wrangler secret put EMDASH_ENCRYPTION_KEY`, plus optional `VOS_ROOM_LICENSE_KEY`).
3. **Build, Migrate, and Deploy:**
   ```bash
   pnpm install
   pnpm wrangler secret put EMDASH_ENCRYPTION_KEY
   pnpm build && pnpm wrangler deploy
   ```
   EmDash `1.8.0` applies core database migrations automatically on first request in default `auto` mode (or use `pnpm emdash migrate` in CI before traffic for large schemas; see `docs.emdashcms.com/deployment/core-migrations/`).
4. **Interactive Tryout & Runbook:**
   - Browse the 3 live demo portals (`Room`, `Chamber`, `Enterprise`), launch any 90-second sandbox, or fetch a free read-only template clone at `https://vantages.app/demos`.
   - Watch a license to run AI revoke itself in the hosted 90-second sandbox at `https://vantages.app/playground`.
   - Follow the complete step-by-step Deployment Guide at `https://vantages.app/docs/guide-self-host-acta-governance-cms-cloudflare`.
   - Upgrade from local `DRAFT_UNSEALED` grey badges to a Human Steward PQC Counter-Seal via the 48h Evidence Review (`850 EUR`) at `https://vantages.app/pages/evidence-review-48h`.

## Integration Disclosure Triad

- **Works without:** External paid SaaS dependencies for local `checks 7/7` CI verification, `DRAFT_UNSEALED` grey badges, SEP-2640 public skill discovery, and public receipt inspection on `https://vantages.app/governance`.
- **Optional:** Prepaid VOS Credits (`29 / 99 / 249 EUR` at `1 EUR = 10 Cr`), 48h Evidence Review (`Room 850 EUR`), Partner Chamber oversight (`2,485 EUR`), and HTTP 402 agent clearinghouse verification (`https://mcp.aiacts.app/mcp`).
- **Requires:** Cloudflare Workers + D1/R2 and Human Steward WebAuthn Passkey sign-off to promote drafts to `SEALED` status.

## Disclaimer

VOS supports structured governance evidence and audit-readiness workflows. It is not legal advice and does not certify regulatory compliance. Unchecked runtime dimensions are explicitly recorded as `NOT_CHECKED`. Humans remain accountable for final approvals and legal interpretations.
