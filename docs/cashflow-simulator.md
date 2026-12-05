# 5-Year Cashflow, Macro Benchmark & Delay Cost Simulator

The **Cashflow Simulator** models long-term wealth creation for any selected district on [`godubai.estate/global-roi-calculator/`](https://www.godubai.estate/global-roi-calculator/).

## Modeling Dimensions

### 1. Rental Strategy
* **Long-Term Lease:** Models annualized net yield after deducting HOA/service charges, maintenance reserves, vacancy buffer, and local rental income tax.
* **Short-Term Airbnb:** Models seasonal occupancy-adjusted gross revenue minus platform/management fees (typically 18%–25%) and utilities.

### 2. Scenario Calibration
* **BASE:** Standard historical equilibrium growth and occupancy.
* **BULL:** Upside appreciation and peak tourism/expat demand sensitivity.
* **BEAR:** Conservative stress test modeling slower capital appreciation and higher vacancy.

### 3. 5-Year Compounding & Live Macro Benchmarks
Each year (`Year 1` through `Year 5`) outputs:
* Projected Property Value
* Annual Net Rent
* Cumulative Net Rent
* **Total Real Estate Wealth** (Property Equity + Cumulative Net Rent)
* **Live Benchmark Equivalents:** Equivalent 5-year portfolio value if the same capital were deployed into **Gold**, **S&P 500**, or **Bitcoin**.

### 4. Cost of Waiting (Delay Cost) Formula
Quantifies the opportunity cost of postponing a purchase by $M$ months (default: 6 months):

```text
Missed Net Rent     = (Year 1 Annual Net Rent / 12) * M
Higher Entry Price  = ((Year 1 Property Value - Initial Capital) / 12) * M
Total Delay Cost    = Missed Net Rent + Higher Entry Price
```

Implementation is available in [`formulas/roi-engine.js`](../formulas/roi-engine.js) and [`formulas/roi_engine.py`](../formulas/roi_engine.py).
