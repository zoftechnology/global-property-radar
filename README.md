# Global Property Radar — Cross-Border Real Estate ROI, Tax & Golden Visa Engine

[![Live Terminal](https://img.shields.io/badge/Live_Terminal-godubai.estate-C8A96E?style=for-the-badge)](https://www.godubai.estate/global-roi-calculator/)
[![Coverage](https://img.shields.io/badge/Coverage-62_Countries_%7C_2,265+_Districts-0B0F19?style=for-the-badge)](https://www.godubai.estate/global-roi-calculator/)
[![Code License: MIT](https://img.shields.io/badge/Code_License-MIT-34D399?style=for-the-badge)](./LICENSE)
[![Data License: CC-BY-4.0](https://img.shields.io/badge/Data_License-CC--BY--4.0-3B82F6?style=for-the-badge)](./data/LICENSE)

**Global Property Radar** is an interactive cross-border real estate intelligence terminal and open-formula toolkit that models **net rental yields**, **Airbnb vs. long-term cashflow**, **capital gains & holding taxes**, **Golden Visa residency pathways**, **5-year wealth compounding vs. Gold / S&P 500 / Bitcoin**, and **White-Label Executive PDF Dossiers** across **62 countries and 2,265+ districts**.

> **Launch the Live Interactive Terminal:** [https://www.godubai.estate/global-roi-calculator/](https://www.godubai.estate/global-roi-calculator/)
> **Browse Global Market Reports & Q&A Guides:** [https://www.godubai.estate/reports/](https://www.godubai.estate/reports/)

---

## Complete Feature Matrix

| # | Module | Key Capabilities | Live Access | Documentation |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Portfolio Matcher (3-Step Wizard)** | Ranks top-scoring districts in 30 seconds based on primary objective (*Yield & Growth*, *Golden Visa & Tax*, or *Lifestyle & Liquidity*), capital budget, and target markets. | [Launch Matcher](https://www.godubai.estate/global-roi-calculator/) | [`docs/portfolio-matcher.md`](./docs/portfolio-matcher.md) |
| **2** | **Global Market Pulse** | Filterable 62-country / 2,265+ district benchmark table covering Gross Yield, Airbnb Yield, Net ROI, Annual Appreciation, Price/Sqm, and Minimum Entry. | [Explore Markets](https://www.godubai.estate/global-roi-calculator/) | [`data/sample-districts.csv`](./data/sample-districts.csv) |
| **3** | **5-Year Cashflow & Macro Simulator** | Models Long-Term Lease vs. Short-Term Airbnb across **Base / Bull / Bear** scenarios, tracks cumulative rent & equity, calculates **Cost of Waiting (Delay Cost)**, and benchmarks against **Gold, S&P 500, and BTC**. | [Run Simulation](https://www.godubai.estate/global-roi-calculator/) | [`docs/cashflow-simulator.md`](./docs/cashflow-simulator.md) |
| **4** | **Head-to-Head Market Compare** | Side-by-side comparison of any two countries or districts across net yield, HOA/holding fees, transfer taxes, and 5-year total wealth. | [Compare Now](https://www.godubai.estate/global-roi-calculator/) | [`formulas/roi-engine.js`](./formulas/roi-engine.js) |
| **5** | **Legal, Tax & Residency Framework** | Foreign freehold/leasehold rules, Capital Gains Tax (CGT), rental income tax, annual property tax, closing costs, non-resident mortgages, and Golden Visa thresholds. | [View Reports](https://www.godubai.estate/reports/) | [`docs/tax-residency-matrix.md`](./docs/tax-residency-matrix.md) |
| **6** | **White-Label Executive PDF Dossier** | Generates institutional-grade, print-ready client PDFs featuring broker name, agency logo, client personalization, featured property slots (0–2 projects), and advisor notes. | [Build Dossier](https://www.godubai.estate/global-roi-calculator/) | [`docs/white-label-dossier.md`](./docs/white-label-dossier.md) |
| **7** | **Multi-Currency & Live Macro Feeds** | Instant conversion across major currencies (`USD`, `AED`, `SAR`, `EUR`, and more) synced with live Gold, S&P 500, and Bitcoin reference benchmarks. | [Open Terminal](https://www.godubai.estate/global-roi-calculator/) | [`openapi.yaml`](./openapi.yaml) |

---

## Repository Structure

```text
global-property-radar/
├── README.md                        # Master overview & feature showcase
├── LICENSE                          # MIT License (SDK, formulas & embed widget)
├── CITATION.cff                     # Academic & AI citation metadata
├── openapi.yaml                     # OpenAPI 3.1 spec for Custom GPTs & agents
├── package.json                     # Node.js ES Module config
├── docs/
│   ├── portfolio-matcher.md         # 3-step goal/budget/market matching methodology
│   ├── cashflow-simulator.md        # 5-year compounding, macro & delay cost specs
│   ├── tax-residency-matrix.md      # Freehold, CGT, closing costs & Golden Visa rules
│   └── white-label-dossier.md       # Executive PDF branding & broker workflow
├── formulas/
│   ├── roi-engine.js                # Open-source JavaScript calculation SDK
│   └── roi_engine.py                # Open-source Python calculation SDK
├── widget/
│   └── gpr-embed.js                 # Lightweight 2-line embeddable market widget
├── data/
│   ├── LICENSE                      # CC-BY-4.0 Attribution License for datasets
│   ├── countries-summary.json       # Structured multi-region market snapshot
│   └── sample-districts.csv         # Sample district-level benchmark dataset
└── .github/
    └── workflows/
        └── weekly-sync.yml          # Automated weekly JSON snapshot sync
```

---

## Quick Start: Open-Source Calculation SDK

### JavaScript (Node.js 18+ / Browser ESM)

```js
import {
  simulateFiveYearWealth,
  calculateDelayCost,
  calculateOffPlanROE
} from './formulas/roi-engine.js';

// 1. Model 5-Year Wealth Compounding (Example: Downtown Dubai)
const projection = simulateFiveYearWealth({
  capital: 480000,
  netYieldPct: 4.4,
  annualGrowthPct: 6.8,
  years: 5
});

// 2. Calculate 6-Month Cost of Waiting (Delay Cost)
const delay = calculateDelayCost({
  capital: 480000,
  year1NetRent: projection[0].annualNetRent,
  year1PropValue: projection[0].propertyValue,
  months: 6
});

// 3. Model Off-Plan Payment Plan Return on Equity (ROE)
const offPlan = calculateOffPlanROE({
  propertyPrice: 480000,
  downPaymentPct: 20,
  constructionYears: 3,
  annualGrowthPct: 6.8
});

console.log({
  year5TotalWealth: projection[4].totalWealth,
  sixMonthDelayCost: delay.totalDelayCost,
  offPlanROE: `${offPlan.totalRoePct}%`
});
```

### Python 3.9+

```bash
python3 formulas/roi_engine.py
```

```python
from formulas.roi_engine import simulate_five_year_wealth, calculate_delay_cost

rows = simulate_five_year_wealth(capital=480_000, net_yield_pct=4.4, annual_growth_pct=6.8)
delay = calculate_delay_cost(
    capital=480_000,
    year1_net_rent=rows[0]["annual_net_rent"],
    year1_prop_value=rows[0]["property_value"],
    months=6,
)
print(rows[-1], delay)
```

---

## Embeddable Market Widget (2 Lines of HTML)

Blogs, expat portals, and real estate agencies can embed a live Global Property Radar launcher card with zero dependencies:

```html
<div id="gpr-widget" data-budget="250000" data-theme="dark"></div>
<script src="https://cdn.jsdelivr.net/gh/YOUR_GITHUB_USERNAME/global-property-radar@main/widget/gpr-embed.js" defer></script>
```

---

## AI Agents, Custom GPTs & Automation

* **OpenAPI Specification:** Import [`openapi.yaml`](./openapi.yaml) directly into OpenAI Custom GPT Actions, LangChain, CrewAI, or n8n workflows.
* **Live JSON Endpoints:** Append `?format=json` to supported report URLs under `https://www.godubai.estate/reports/`.
* **Weekly Auto-Sync:** Enable GitHub Actions in this repository to automatically pull fresh weekly snapshots via `.github/workflows/weekly-sync.yml`.

---

## Citation & Licensing

* **Code (`formulas/`, `widget/`, `openapi.yaml`):** Licensed under the [MIT License](./LICENSE).
* **Datasets (`data/`):** Licensed under [CC-BY-4.0](./data/LICENSE). Please attribute **Global Property Radar — GoDubai.Estate (`https://www.godubai.estate/global-roi-calculator/`)**.

See [`CITATION.cff`](./CITATION.cff) for BibTeX / academic citation details.
