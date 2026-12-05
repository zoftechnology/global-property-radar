"""
Global Property Radar — Open-Source Python Real Estate ROI & Compounding SDK
Live 62-Country Terminal: https://www.godubai.estate/global-roi-calculator/
License: MIT
"""

from typing import Dict, List


def calculate_net_yield(
    property_price: float,
    gross_annual_rent: float,
    annual_hoa: float = 0.0,
    management_pct: float = 0.0,
    rental_tax_pct: float = 0.0,
    annual_property_tax: float = 0.0,
) -> Dict[str, float]:
    management_fee = gross_annual_rent * (management_pct / 100.0)
    pre_tax_net = max(0.0, gross_annual_rent - annual_hoa - management_fee - annual_property_tax)
    rental_tax = pre_tax_net * (rental_tax_pct / 100.0)
    net_annual_rent = max(0.0, pre_tax_net - rental_tax)

    return {
        "gross_yield_pct": round((gross_annual_rent / property_price) * 100.0, 2),
        "net_yield_pct": round((net_annual_rent / property_price) * 100.0, 2),
        "net_annual_rent": round(net_annual_rent),
        "monthly_net_cashflow": round(net_annual_rent / 12.0),
    }


def simulate_five_year_wealth(
    capital: float,
    net_yield_pct: float,
    annual_growth_pct: float,
    years: int = 5,
    gold_cagr_pct: float = 9.2,
    sp500_cagr_pct: float = 10.1,
) -> List[Dict[str, int]]:
    rows: List[Dict[str, int]] = []
    property_value = float(capital)
    cumulative_rent = 0.0

    for year in range(1, years + 1):
        annual_net_rent = property_value * (net_yield_pct / 100.0)
        property_value *= 1.0 + (annual_growth_pct / 100.0)
        cumulative_rent += annual_net_rent

        gold_eq = capital * ((1.0 + gold_cagr_pct / 100.0) ** year)
        sp500_eq = capital * ((1.0 + sp500_cagr_pct / 100.0) ** year)

        rows.append(
            {
                "year": year,
                "property_value": round(property_value),
                "annual_net_rent": round(annual_net_rent),
                "cumulative_rent": round(cumulative_rent),
                "total_wealth": round(property_value + cumulative_rent),
                "gold_equivalent": round(gold_eq),
                "sp500_equivalent": round(sp500_eq),
            }
        )
    return rows


def calculate_delay_cost(
    capital: float,
    year1_net_rent: float,
    year1_prop_value: float,
    months: int = 6,
) -> Dict[str, int]:
    missed_rent = max(0.0, (year1_net_rent / 12.0) * months)
    higher_entry_price = max(0.0, ((year1_prop_value - capital) / 12.0) * months)
    return {
        "months": months,
        "missed_rent": round(missed_rent),
        "higher_entry_price": round(higher_entry_price),
        "total_delay_cost": round(missed_rent + higher_entry_price),
    }


if __name__ == "__main__":
    proj = simulate_five_year_wealth(capital=480_000, net_yield_pct=4.4, annual_growth_pct=6.8)
    delay = calculate_delay_cost(
        capital=480_000,
        year1_net_rent=proj[0]["annual_net_rent"],
        year1_prop_value=proj[0]["property_value"],
        months=6,
    )
    print("Year 5 Projection:", proj[-1])
    print("6-Month Delay Cost:", delay)
