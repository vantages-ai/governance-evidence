# Architecture & Operational Workflow (`vantages-ai/governance-evidence`)

> **Role in VOS & Acta CMS:** Your AI System's Verifiable Evidence Dossier Template & GitHub Site Kit ([`site-kit/`](../site-kit/README.md))  
> **Companion Surfaces:** [`vantages-ai/acta-emdash-plugins`](https://github.com/vantages-ai/acta-emdash-plugins) ([`acta-seals` `1.10.4`](https://vantages.app/plugins/acta-seals), [`acta-radar` `1.9.2`](https://vantages.app/plugins/acta-radar), [`acta-steward` `1.9.1`](https://vantages.app/plugins/acta-steward), [`acta-remix` `1.9.0`](https://vantages.app/plugins/acta-remix), [`acta-calculators` `1.9.0`](https://vantages.app/plugins/acta-calculators)), [`vantages.app/demos`](https://vantages.app/demos) (`One Repo, Three Doors`), [5-Pillar Suite Guide](https://vantages.app/docs/guide-acta-5-pillar-emdash-governance-plugin-suite) & 60 Regulation-Mapped Cookbook Recipes ([`vantages.app/docs/category/recipe`](https://vantages.app/docs/category/recipe) | [`vantages.app/bot`](https://vantages.app/bot))

---

## 1. Purpose & Audience (`governance-evidence` vs `Acta CMS` & Cookbook)

| Dimension | `vantages-ai/governance-evidence` (This Repository) | `Acta CMS` & Cookbook Surfaces (`vantages.app`) |
| :--- | :--- | :--- |
| **Role** | Public **open-source starter evidence template** cloned by each AI deployer or project (`Use this template`). | Hosted control plane, the 5 first-party [`vantages-ai/acta-emdash-plugins`](https://github.com/vantages-ai/acta-emdash-plugins) extensions ([`acta-seals`](https://vantages.app/plugins/acta-seals), [`acta-radar`](https://vantages.app/plugins/acta-radar), [`acta-steward`](https://vantages.app/plugins/acta-steward), [`acta-remix`](https://vantages.app/plugins/acta-remix), [`acta-calculators`](https://vantages.app/plugins/acta-calculators)), and 60 regulation-mapped Cookbook remediation manifests. |
| **Target Audience** | AI Deployers, CTOs, DPOs, CROs, and Compliance Engineers assembling system evidence. | Platform Engineers, Security Auditors, and Accredited Chamber (`Role >= 40`) reviewers. |
| **Outputs** | Structured manifests (`agent.json`, `gbom.json`), Annex IV / Art. 9 / Art. 14 records, and `checks 7/7` CI proofs. | Live diagnostics (`/scan`), Cookbook remediation patches ([`/bot`](https://vantages.app/bot)), Dual PQC Seals, and Living Passports ([`/showcase`](https://vantages.app/showcase)). |

---

## 2. File & Schema Reference

- **`agent.json`** *(validated by [`schemas/agent.v1.schema.json`](../schemas/agent.v1.schema.json))*: Declares `app_id`, `organization`, `canonical_url`, `jurisdictions` (`eu`, `us`, `global`), `risk_tier`, `oversight_mode`, and `approvals_policy`.
- **`gbom.json`** *(validated by [`schemas/gbom.v1.schema.json`](../schemas/gbom.v1.schema.json))*: Governance Bill of Materials declaring `models`, `datasets`, `mcp_tools`, `negative_fact_disclosures` (`NOT_CHECKED`), and `rfc8785_canonical_sha256`.
- **`.well-known/poppy.json`**: Discovery descriptor (`schema: "poppy/0.1"`) linking endpoint readiness probes from `https://vantages.app/scan`.
- **`annex-iv/annex-iv-template.md`**: EU AI Act Article 11 & Annex IV + ISO/IEC 42001 technical documentation starter structure.
- **`risk-assessment/`**: `risk-register-template.json` (`vos.risk_register.v1`) and `adversarial-evaluation-template.md` for Article 9 & NIST AI RMF risk evaluations.
- **`oversight/article-14-signoff-log.json`**: Structured human oversight register (`vos.art14_oversight_log.v1`) requiring Chamber Reviewer `role_level >= 40`.
- **`receipts/rfc8785-receipt-example.json`**: Reference receipt structure (`vos.rfc8785_evidence_receipt.v1`) pointing to public verification portals (`https://vantages.app/governance` and `https://vantages.app/verify/<receipt_id>`).
- **`.acta/cookbook/` & `evidence/remediation/`**: Standardized target directories populated when Cookbook remediation patches (`vos.acta_cookbook_control.v1`) are applied via [`https://vantages.app/bot`](https://vantages.app/bot).

---

## 3. How Deterministic `checks 7/7` Works

Running `node scripts/verify-governance-evidence.mjs` locally (or via `.github/workflows/acta-evidence-checks.yml` on every push and Pull Request) executes seven zero-dependency verification gates:

1. **`CHK-01` (`agent-manifest`):** Validates `agent.json` fields (`app_id`, `jurisdictions`, `oversight_mode`) and `.well-known/poppy.json` (`poppy/0.1`).
2. **`CHK-02` (`gbom-negative-facts`):** Validates `gbom.json` (`vos.gbom.v1`) and requires at least one explicit `NOT_CHECKED` negative-fact disclosure.
3. **`CHK-03` (`annex-iv-and-risk`):** Confirms `docs/ARCHITECTURE-AND-WORKFLOW.md`, `annex-iv/annex-iv-template.md`, `risk-assessment/risk-register-template.json`, and `adversarial-evaluation-template.md` exist and meet minimum completeness thresholds.
4. **`CHK-04` (`art14-oversight-log`):** Validates `oversight/article-14-signoff-log.json` and enforces `role_level >= 40` on reviewer signoff records.
5. **`CHK-05` (`cookbook-patch-coherence`):** Validates JSON Schemas (`schemas/*.schema.json`), patch target folders (`.acta/cookbook/`, `evidence/remediation/`), and any applied `.acta/cookbook/*.json` control manifests.
6. **`CHK-06` (`rfc8785-digest-shape`):** Validates `receipts/rfc8785-receipt-example.json` and computes a live RFC 8785 canonical JSON (JCS) SHA-256 digest over `agent.json` + `gbom.json`.
7. **`CHK-07` (`zero-secrets-safe-copy`):** Scans repository files to block leaked tokens/private keys and prohibited legal-certification claims.

When a remediation PR passes all seven checks (`7/7 PASS`), GitHub `check_suite` / `workflow_run` telemetry advances the linked ticket on [`https://vantages.app/bot`](https://vantages.app/bot) to **`Ready for Notary Seal`**.

---

## 4. Six-Stage Notarial Docket (`E1 .. E6`) & Runtime Drift Interlock

1. **`E1_INTAKE` -> `E2_EVIDENCE_MAP` -> `E3_REMEDIATION`:** System evidence is mapped against statutory obligations and missing controls are patched via Cookbook remediation PRs.
2. **`E4_ART14_OVERSIGHT`:** An accredited Partner Chamber (`Role >= 40`) reviews the evidence dossier and signs off under Article 14 human oversight.
3. **`E5_PQC_SEALING` -> `E6_HANDOVER`:** Root Notary countersigns with `Ed25519 + NIST FIPS 204 ML-DSA-65` and issues a Living Passport at the **Master Sigil Archive** (`https://vantages.app/showcase/<app_id>-sigil`), unified with `/listings/<app_id>` (`SoftwareApplication`), `/governance/signals` (90-day conformity signals), and `/governance?seal=<seal_id>#evidence` (HDFL ledger receipt).
4. **Runtime Drift (`VOIDED_ON_DRIFT`):** If deployed manifests diverge from the anchored RFC 8785 digest without human re-review, the edge badge fails closed to `VOIDED_ON_DRIFT` until re-verified.

---

> **Non-Legal Attestation Notice:** Template manifests, CI checks, and cryptographic seals provide tamper-evident process attestation, not legal certification. Human stewards remain solely accountable.
