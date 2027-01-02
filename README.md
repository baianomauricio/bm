# bm

Personal website of **Mauricio Silva** — personal life and spare-time interests. A plain HTML/CSS/JS holding page for now.

- **Production:** https://www.baianomauricio.com
- **Dev/staging:** https://baianomauricio-35586.web.app
- **Hosting:** Firebase Hosting, project `baianomauricio-35586` (Spark/free tier — no billing, no backend)

This site is the personal member of a three-site collection: [mauriciosilva.com](https://www.mauriciosilva.com) (professional life), this site (personal life), [baiano.photos](https://www.baiano.photos) (photography). The sites cross-link intentionally.

## Pages

| Route | Content |
|---|---|
| `/` | Holding page — minimal, with Hobby → Finance, Retirement → Planning, Technical and Security expandable launchers side by side, linking the finance, retirement, technical and security pages |
| `/finance/stocks/chart_pattern.html` | Bearish Candlestick Patterns reference - 16 pattern cards with example charts, plus a MACD Indicator section (signal line crossover, divergence, centerline crossover — bullish and bearish) |
| `/finance/stocks/options_strategies.html` | 3 Options Strategies - embedded Tom Sosnoff video with tabs for naked short puts, credit spreads and covered calls, payoff charts, portfolio split and risk notes |
| `/finance/stocks/visual_vocabulary.html` | Visual Vocabulary - 74 chart types in 9 colour-coded data relationships plus an added Pareto card, with icons and descriptions (source: Financial Times Visual vocabulary, CC BY-SA 4.0) |
| `/finance/stocks/market_recovery.html` | Market Shocks & Recovery - S&P 500 returns 1 and 12 months after 28 major world events, 1940–2026, with sparklines and a near-a-recession column (source: LPL Financial; three rows computed from index closes) |
| `/finance/stocks/sp500_large_down_days.html` | S&P 500 Number of Large Down Days - year-by-year heatmap of large S&P 500 declines from 1950 through December 24, 2026 |
| `/finance/stocks/tax_control_triangle.html` | The Tax Control Triangle - taxable, tax-deferred and tax-free buckets diagram with a worked $180k example (source: retirement-planning seminar slide, owner's photographs) |
| `/finance/fdic_insurance_limits.html` | History of FDIC Insurance Limits - sourced timeline of U.S. deposit insurance limits, from $2,500 in 1934 to $250,000 today |
| `/finance/fund_comparison.html` | Fund Comparison - SPAXX, VUSXX, FDRXX, SWVXX, STRC and TRBCX side by side: yield, expense ratio, minimum, price risk, returns and holdings (sources on page, checked 2027-01-01) |
| `/automotive/maintenance_costs.html` | Car maintenance costs and Tesla business lines - Consumer Reports' 2023 maintenance and repair cost chart, plus an illustrated breakdown of Tesla's business lines |
| `/retirement/planning/family_trust_structure.html` | Family Trust Structure - ownership, management, succession and separate business risks; grantor, family trust, holding company and separate LLCs diagram (source: The Marathon Group) |
| `/retirement/planning/family_wealth_structure.html` | Family Wealth Structure - flowchart of trusts, holding company, LLCs, accounts and insurance, with verification notes (adapted from a @marcusegiebor Instagram post) |
| `/technical/iphone_tips.html` | iPhone Tips - security, storage, hidden codes, Wi-Fi troubleshooting and a Pi-hole + Nextcloud home-server guide, collected from saved posts |
| `/technical/mac_tips.html` | Mac Tips - privacy, trackpad and Finder settings for a new MacBook, collected from saved posts |
| `/technical/whatsapp_tips.html` | WhatsApp Tips - two-step verification security PIN how-to and document-sharing caution |
| `/technical/root_cause_analysis.html` | Root Cause Analysis Tools - 14 methods in four groups, each with a sketch and when to use it (inspired by a latifsetiawan.crm Instagram carousel) |
| `/security/ssn_locks.html` | SSN Protection: 7 Free Locks - credit-bureau freezes, IRS IP PIN, E-Verify Self Lock, Social Security account block, ChexSystems, NCTUE, and Innovis & LexisNexis freezes (source: @smartfinancesociety Instagram carousel) |
| `/food/tea_and_juices.html` | Tea & Juice Recipes - 4 tea lattes and 6 ginger drinks with ingredients, steps, sources and AI-generated illustrative photos (in `public/food/img/`); English / Português (BR) toggle, drink names kept in English; Portuguese-language browsers open in Portuguese, all others in English (a saved choice or `?lang=en` / `?lang=pt` overrides) |
| `/ai/` | AI Fieldnotes index |
| `/ai/llm-model-comparison.html` | Dated comparison guide for OpenAI, Anthropic, xAI and Gemini, with an accessible vendor filter, task guide and official sources |
| `/ai/claude-secret-codes.html` | Five Claude prompt shortcuts from Outskill, with attribution and unverified-claims notes |

## Site-wide behavior

- **Breadcrumb bar:** a fixed 25px bar at the top of every page, showing the trail from Home (e.g. Home / Finance / Stocks / Chart Patterns). Finance, Stocks and Security are plain text until index pages exist for those segments. The bar scrolls horizontally on narrow screens.
- **Curtains wipe transition:** plain left-clicks on same-origin links wipe three dark panels across the screen before navigating; the new page loads covered and lifts the curtain. The panels' leading edge is slanted 12°. Vanilla JS + CSS only — no framework, no CDN, no new requests. Reduced motion disables it; with JS off, navigation is plain.

## Sitemap

- https://www.baianomauricio.com/ (holding page — the sitemap will grow when the real site is scoped)
- https://www.baianomauricio.com/finance/stocks/chart_pattern.html (Bearish Candlestick Patterns reference)
- https://www.baianomauricio.com/finance/stocks/options_strategies.html (3 Options Strategies)
- https://www.baianomauricio.com/finance/stocks/visual_vocabulary.html (Visual Vocabulary chart reference)
- https://www.baianomauricio.com/finance/stocks/market_recovery.html (Market Shocks & Recovery reference)
- https://www.baianomauricio.com/finance/stocks/tax_control_triangle.html (The Tax Control Triangle reference)
- https://www.baianomauricio.com/finance/stocks/sp500_large_down_days.html (S&P 500 Number of Large Down Days)
- https://www.baianomauricio.com/finance/fdic_insurance_limits.html (History of FDIC Insurance Limits)
- https://www.baianomauricio.com/finance/fund_comparison.html (Fund comparison)
- https://www.baianomauricio.com/automotive/maintenance_costs.html (Car maintenance costs and Tesla business lines)
- https://www.baianomauricio.com/retirement/planning/family_trust_structure.html (Family Trust Structure reference)
- https://www.baianomauricio.com/retirement/planning/family_wealth_structure.html (Family Wealth Structure flowchart)
- https://www.baianomauricio.com/technical/iphone_tips.html (iPhone Tips reference)
- https://www.baianomauricio.com/technical/mac_tips.html (Mac Tips reference)
- https://www.baianomauricio.com/technical/whatsapp_tips.html (WhatsApp Tips reference)
- https://www.baianomauricio.com/technical/root_cause_analysis.html (Root Cause Analysis Tools)
- https://www.baianomauricio.com/security/ssn_locks.html (SSN Protection: 7 Free Locks reference)

- https://www.baianomauricio.com/food/tea_and_juices.html (Tea & Juice Recipes)
- https://www.baianomauricio.com/ai/ (AI hobby)
- https://www.baianomauricio.com/ai/claude-secret-codes.html (Claude prompting reference)

## Repo layout

- `public/` — site source and deploy directory: the `index.html` holding page plus standalone pages in `finance/stocks/`, `security/`, `retirement/planning/`, `technical/`, `food/` and `automotive/`, and the AI hobby pages in `ai/`
- `firebase.json` — Hosting config (`public/` web root)
- `.github/workflows/` — CI: pushes to `master` auto-deploy to production

## Workflow

1. Requirements live in the portfolio repo: `documentation/bm/requirements.md` (versioned, owned by Elizabeth).
2. Edit files under `public/`, commit, push to `master` — GitHub Actions deploys to production automatically.

## Constraints

- **Cost:** everything stays on free tiers — Firebase Spark, GitHub Actions.
- **Secrets:** never committed. Production deploys use the `FIREBASE_SERVICE_ACCOUNT` GitHub secret.
