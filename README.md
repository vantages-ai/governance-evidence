# VOS Acta AI Governance Evidence Template

[![VOS Acta Sigil Status](https://vantages.app/api/sigil/governance-evidence.svg)](https://vantages.app/showcase)

> **Your AI System's Verifiable Evidence Dossier.**  
> Official open-source starter template & GitHub Site Kit for AI systems governed under **VOS & Acta CMS** (`Starter`, `Room`, `Chamber`, and `Enterprise` across **EU AI Act**, **US NIST AI RMF**, and **ISO/IEC 42001**).

---

## How This Template Connects to Acta CMS (`EmDash CMS + Cloudflare Kumo UI`)

- **[`vantages-ai/governance-evidence`](https://github.com/vantages-ai/governance-evidence) (This Public Template & [`site-kit/`](./site-kit/README.md)):** Lives inside **your** project or organization. It stores your system's identity (`agent.json`), Governance Bill of Materials (`gbom.json`), Annex IV technical documentation, Article 9 risk registers, Article 14 human signoff logs, the Astro 7 `site-kit/` starter (supporting the `Acta Governance Stack`), and a deterministic **`checks 7/7`** verification suite.
- **[`vantages-ai/acta-emdash-plugins`](https://github.com/vantages-ai/acta-emdash-plugins) (5 First-Party EmDash Plugins):** Open TypeScript source & reproducible build parity (`verify-parity.mjs`) for [`@vantages/acta-seals`](https://vantages.app/plugins/acta-seals) (`1.10.4`, `r_wrlaqngqttpwu6wv`), [`@vantages/acta-radar`](https://vantages.app/plugins/acta-radar) (`1.9.2`), [`@vantages/acta-steward`](https://vantages.app/plugins/acta-steward) (`1.9.1`), [`@vantages/acta-remix`](https://vantages.app/plugins/acta-remix) (`1.9.0`), and [`@vantages/acta-calculators`](https://vantages.app/plugins/acta-calculators) (`1.9.0`) ([5-Pillar Suite Guide](https://vantages.app/docs/guide-acta-5-pillar-emdash-governance-plugin-suite)).
- **Live Demo Portals & Sandboxes (`One Repo, Three Doors`):** Evaluate live `Room`, `Chamber`, and `Enterprise` Governance CMS portals, launch 90-second sandboxes, or clone clean template starters at [`https://vantages.app/demos`](https://vantages.app/demos).
- **60 Regulation-Mapped Cookbook Recipes & Live Board:** Browse the 60 Cookbook Recipes at [`https://vantages.app/docs/category/recipe`](https://vantages.app/docs/category/recipe) and track automated gap-to-control remediation telemetry on [`https://vantages.app/bot`](https://vantages.app/bot).

---

## Repository Structure

```text
governance-evidence/
|-- .acta/cookbook/                          # Target directory for Cookbook control patches
|-- .github/workflows/acta-evidence-checks.yml  # Deterministic 7/7 GitHub Actions CI gate
|-- .well-known/poppy.json                   # Poppy 0.1 AI discovery manifest for /scan
|-- docs/ARCHITECTURE-AND-WORKFLOW.md        # Detailed operational & 6-stage docket guide
|-- evidence/remediation/                    # Target directory for remediation evidence
|-- schemas/                                 # JSON Schemas (agent.v1, gbom.v1, cookbook-control.v1)
|-- scripts/verify-governance-evidence.mjs   # Zero-dependency Node.js 7/7 local & CI verifier
|-- annex-iv/                                # EU AI Act Annex IV & ISO/IEC 42001 templates
|-- risk-assessment/                         # Article 9 & NIST AI RMF risk & adversarial records
|-- oversight/                               # Article 14 human-in-the-loop signoff log template
|-- receipts/                                # RFC 8785 & NIST FIPS 204 ML-DSA-65 proof pointers
|-- agent.json                               # System identity, risk tier, and oversight mode
\-- gbom.json                                # Models, datasets, MCP tools, NOT_CHECKED & digest
```

---

## Quick Start

1. **Create your evidence repository:** Click **Use this template** on GitHub (`https://github.com/vantages-ai/governance-evidence`) or link an optional repository when opening an **Acta Room** in VOS & Acta CMS.
2. **Declare your system:** Populate `agent.json`, `gbom.json`, and `.well-known/poppy.json` for your AI application or agent endpoint.
3. **Run local `checks 7/7` verification (Node.js >= 20, zero dependencies):**
   ```bash
   node scripts/verify-governance-evidence.mjs
   ```
4. **Scan, Install & Remediate:**
   - Run a free live diagnostic at [`https://vantages.app/scan`](https://vantages.app/scan).
   - Install any of the five first-party EmDash Store plugins from [`https://github.com/vantages-ai/acta-emdash-plugins`](https://github.com/vantages-ai/acta-emdash-plugins): [`@vantages/acta-seals`](https://vantages.app/plugins/acta-seals) (`1.10.4` `r_wrlaqngqttpwu6wv`), [`@vantages/acta-radar`](https://vantages.app/plugins/acta-radar) (`1.9.2`), [`@vantages/acta-steward`](https://vantages.app/plugins/acta-steward) (`1.9.1`), [`@vantages/acta-remix`](https://vantages.app/plugins/acta-remix) (`1.9.0`), and [`@vantages/acta-calculators`](https://vantages.app/plugins/acta-calculators) (`1.9.0`), documented end-to-end in [`guide-acta-5-pillar-emdash-governance-plugin-suite`](https://vantages.app/docs/guide-acta-5-pillar-emdash-governance-plugin-suite).
   - Explore the interactive **Acta Governance Stack** portals (`Room`, `Chamber`, `Enterprise`) or clone starter templates at [`https://vantages.app/demos`](https://vantages.app/demos), and deploy the included [`site-kit/`](./site-kit/README.md) on Cloudflare Workers (`emdash@1.7.1`).
   - Map detected gaps against the 60 Cookbook Recipes at [`https://vantages.app/docs/category/recipe`](https://vantages.app/docs/category/recipe) and track remediation signals at [`https://vantages.app/bot`](https://vantages.app/bot).
   - Request a **48h AIActs Evidence Review (`EUR 850`)** at [`https://vantages.app/pages/evidence-review-48h`](https://vantages.app/pages/evidence-review-48h) for Hosted Chamber Article 14 oversight, dual-signature PQC sealing, and a **Master Sigil Archive** dossier on [`https://vantages.app/showcase`](https://vantages.app/showcase) (example: [`cloudflare-emdash-kumo-stack-sigil`](https://vantages.app/showcase/cloudflare-emdash-kumo-stack-sigil)).
5. **Read Full Documentation:** See [`docs/ARCHITECTURE-AND-WORKFLOW.md`](./docs/ARCHITECTURE-AND-WORKFLOW.md).

---

## Disclosure & Accountability

- **Works without:** External third-party SaaS wallets or mandatory public GitHub account linkage (Shared `Acta Rooms` operate natively on VOS D1 with tamper-evident RFC 8785 receipts verified free of charge on [`https://vantages.app/governance`](https://vantages.app/governance)).
- **Optional:** Linking a repository created from this template (`client_github_repo`) enables GitHub Actions `checks 7/7` tracking and automated Cookbook remediation workflows.
- **Requires:** Human steward review (`Role >= 40` / Article 14 oversight) for seal issuance; runtime drift against the anchored RFC 8785 digest switches public badges fail-closed to `VOIDED_ON_DRIFT`.

> **Non-Legal Attestation Notice:** VOS supports governance, evidence, and audit-readiness workflows. It is not legal advice and does not certify compliance by itself. VOS SEALs are verifiable evidence receipts for eligible governance actions, not legal certifications or guarantees of regulatory approval. Human stewards remain solely accountable.
