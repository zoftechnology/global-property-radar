/**
 * Global Property Radar — Open-Source Real Estate ROI, Compounding & Delay Cost SDK
 * Live 62-Country Terminal: https://www.godubai.estate/global-roi-calculator/
 * License: MIT
 */

/**
 * Calculate net rental yield after annual HOA, maintenance, management, and rental tax.
 * @param {Object} params
 * @param {number} params.propertyPrice - Total purchase price in USD
 * @param {number} params.grossAnnualRent - Gross annual rental income in USD
 * @param {number} [params.annualHoa=0] - Annual HOA / service charges in USD
 * @param {number} [params.managementPct=0] - Property management fee percentage (0-100)
 * @param {number} [params.rentalTaxPct=0] - Effective tax rate on net rent (0-100)
 * @param {number} [params.annualPropertyTax=0] - Recurring annual municipal/property tax in USD
 */
export function calculateNetYield({
  propertyPrice,
  grossAnnualRent,
  annualHoa = 0,
  managementPct = 0,
  rentalTaxPct = 0,
  annualPropertyTax = 0
}) {
  const managementFee = grossAnnualRent * (managementPct / 100);
  const preTaxNet = Math.max(0, grossAnnualRent - annualHoa - managementFee - annualPropertyTax);
  const rentalTax = preTaxNet * (rentalTaxPct / 100);
  const netAnnualRent = Math.max(0, preTaxNet - rentalTax);

  return {
    grossYieldPct: Number(((grossAnnualRent / propertyPrice) * 100).toFixed(2)),
    netYieldPct: Number(((netAnnualRent / propertyPrice) * 100).toFixed(2)),
    netAnnualRent: Math.round(netAnnualRent),
    monthlyNetCashflow: Math.round(netAnnualRent / 12)
  };
}

/**
 * Simulate multi-year compounding property equity and cumulative net rental income.
 * @param {Object} params
 * @param {number} params.capital - Modeled investment capital in USD
 * @param {number} params.netYieldPct - Net annual rental yield percentage
 * @param {number} params.annualGrowthPct - Expected annual property appreciation percentage
 * @param {number} [params.years=5] - Projection horizon in years
 * @param {number} [params.goldCagrPct=9.2] - Benchmark annual Gold CAGR percentage
 * @param {number} [params.sp500CagrPct=10.1] - Benchmark annual S&P 500 CAGR percentage
 */
export function simulateFiveYearWealth({
  capital,
  netYieldPct,
  annualGrowthPct,
  years = 5,
  goldCagrPct = 9.2,
  sp500CagrPct = 10.1
}) {
  const rows = [];
  let propertyValue = capital;
  let cumulativeRent = 0;

  for (let year = 1; year <= years; year++) {
    const annualNetRent = propertyValue * (netYieldPct / 100);
    propertyValue = propertyValue * (1 + annualGrowthPct / 100);
    cumulativeRent += annualNetRent;

    const goldEquivalent = capital * Math.pow(1 + goldCagrPct / 100, year);
    const sp500Equivalent = capital * Math.pow(1 + sp500CagrPct / 100, year);

    rows.push({
      year,
      propertyValue: Math.round(propertyValue),
      annualNetRent: Math.round(annualNetRent),
      cumulativeRent: Math.round(cumulativeRent),
      totalWealth: Math.round(propertyValue + cumulativeRent),
      goldEquivalent: Math.round(goldEquivalent),
      sp500Equivalent: Math.round(sp500Equivalent)
    });
  }

  return rows;
}

/**
 * Calculate the estimated Cost of Waiting (Delay Cost) in missed rent and higher entry price.
 * @param {Object} params
 * @param {number} params.capital - Initial property price today
 * @param {number} params.year1NetRent - Year 1 projected annual net rent
 * @param {number} params.year1PropValue - Year 1 projected property value
 * @param {number} [params.months=6] - Delay period in months
 */
export function calculateDelayCost({
  capital,
  year1NetRent,
  year1PropValue,
  months = 6
}) {
  const missedRent = Math.max(0, (year1NetRent / 12) * months);
  const higherEntryPrice = Math.max(0, ((year1PropValue - capital) / 12) * months);

  return {
    months,
    missedRent: Math.round(missedRent),
    higherEntryPrice: Math.round(higherEntryPrice),
    totalDelayCost: Math.round(missedRent + higherEntryPrice)
  };
}

/**
 * Calculate leveraged Return on Equity (ROE) for off-plan / installment payment plans.
 * @param {Object} params
 * @param {number} params.propertyPrice - Total contract price
 * @param {number} params.downPaymentPct - Capital deployed prior to handover (e.g., 20 or 40)
 * @param {number} [params.constructionYears=3] - Years until handover
 * @param {number} params.annualGrowthPct - Expected annual capital appreciation percentage
 */
export function calculateOffPlanROE({
  propertyPrice,
  downPaymentPct,
  constructionYears = 3,
  annualGrowthPct
}) {
  const equityDeployed = propertyPrice * (downPaymentPct / 100);
  const handoverValue = propertyPrice * Math.pow(1 + annualGrowthPct / 100, constructionYears);
  const grossGain = handoverValue - propertyPrice;
  const totalRoePct = (grossGain / equityDeployed) * 100;

  return {
    equityDeployed: Math.round(equityDeployed),
    handoverValue: Math.round(handoverValue),
    grossCapitalGain: Math.round(grossGain),
    totalRoePct: Number(totalRoePct.toFixed(1)),
    annualizedRoePct: Number((totalRoePct / constructionYears).toFixed(1))
  };
}

/**
 * Head-to-head comparison helper between two districts over a 5-year horizon.
 */
export function compareMarkets(capital, marketA, marketB) {
  const projA = simulateFiveYearWealth({
    capital,
    netYieldPct: marketA.netYieldPct,
    annualGrowthPct: marketA.annualGrowthPct
  });
  const projB = simulateFiveYearWealth({
    capital,
    netYieldPct: marketB.netYieldPct,
    annualGrowthPct: marketB.annualGrowthPct
  });

  const finalA = projA[projA.length - 1];
  const finalB = projB[projB.length - 1];

  return {
    winner: finalA.totalWealth >= finalB.totalWealth ? marketA.name : marketB.name,
    wealthSpreadUsd: Math.abs(finalA.totalWealth - finalB.totalWealth),
    marketA: { name: marketA.name, ...finalA },
    marketB: { name: marketB.name, ...finalB }
  };
}
