/* America by the Numbers — the figures.
 * Every number below was checked against its named source on 26 November 2026.
 * Annual figures use 2024 as the backbone; monthly figures are the latest
 * verified release. Nothing here is invented: a figure that could not be
 * verified was left out. All sources are named as plain text, never as links,
 * so the site loads nothing over the network.
 */

window.SITE_DATA = {
  checked: '26 November 2026',

  headline: [
    { label: 'Population', value: '340.1', unit: 'million', note: 'Up 1.0% in a year, the fastest growth since 2001', source: 'U.S. Census Bureau, July 1, 2024' },
    { label: 'Gross domestic product', value: '$29.3', unit: 'trillion', note: 'Real growth 2.8% in 2024', source: 'U.S. Bureau of Economic Analysis, 2024' },
    { label: 'Unemployment rate', value: '4.1', unit: '%', note: '165,000 payroll jobs added in October', source: 'U.S. Bureau of Labor Statistics, October 2026' },
    { label: 'Consumer prices (CPI)', value: '+3.7', unit: '%', note: 'Over the 12 months to September 2026', source: 'U.S. Bureau of Labor Statistics, September 2026' },
    { label: 'Median household income', value: '$83,730', unit: '', note: 'The middle household earned this much in 2024', source: 'U.S. Census Bureau, 2024' },
    { label: 'Federal debt', value: '$40.73', unit: 'trillion', note: 'Held by the public: $32.90 trillion', source: 'U.S. Department of the Treasury, November 23, 2026' }
  ],

  /* Nominal GDP, trillion dollars, U.S. Bureau of Economic Analysis.
   * 2024 and 2025 are the BEA state-accounts vintage (2024: $29.298 trillion,
   * 2025: $30.762 trillion); 2019-2023 are the BEA national accounts. */
  gdpNominal: [
    { year: 2019, value: 21.54 },
    { year: 2020, value: 21.32 },
    { year: 2021, value: 23.59 },
    { year: 2022, value: 26.01 },
    { year: 2023, value: 27.72 },
    { year: 2024, value: 29.30 },
    { year: 2025, value: 30.76 }
  ],

  /* Real GDP growth, percent change from the previous year,
   * U.S. Bureau of Economic Analysis. */
  gdpRealGrowth: [
    { year: 2020, value: -2.2 },
    { year: 2021, value: 6.1 },
    { year: 2022, value: 2.5 },
    { year: 2023, value: 2.9 },
    { year: 2024, value: 2.8 }
  ],

  /* CPI, percent change over the 12 months to September 2026,
   * U.S. Bureau of Labor Statistics. October 2026 rose 0.4% on the month
   * (index 337.511); no 12-month October rate exists because October 2025
   * data was not collected during the federal shutdown. */
  cpiComponents: [
    { label: 'Gasoline', value: 34.2 },
    { label: 'Energy', value: 20.4 },
    { label: 'All items (headline CPI)', value: 3.7 },
    { label: 'Shelter', value: 3.2 },
    { label: 'Food', value: 2.5 },
    { label: 'Core CPI (ex food and energy)', value: 2.6 }
  ],

  /* Population by broad age group, percent of all residents.
   * Under 18 (21.4%) and 65 and over (18.0%) are American Community Survey
   * 2024 1-year estimates, U.S. Census Bureau; the middle group is the
   * remainder, computed from those two verified shares. */
  ageGroups: [
    { label: 'Under 18', value: 21.4 },
    { label: 'Ages 18 to 64', value: 60.6 },
    { label: '65 and over', value: 18.0 }
  ],

  /* State unemployment rates, percent, seasonally adjusted, August 2026,
   * U.S. Bureau of Labor Statistics. The five lowest and the five highest. */
  unempExtremes: [
    { label: 'South Dakota', value: 2.0 },
    { label: 'North Dakota', value: 2.2 },
    { label: 'Vermont', value: 2.6 },
    { label: 'New Hampshire', value: 2.8 },
    { label: 'Nebraska', value: 2.9 },
    { label: 'Washington', value: 4.9 },
    { label: 'Michigan', value: 5.0 },
    { label: 'California', value: 5.1 },
    { label: 'Connecticut', value: 5.1 },
    { label: 'Oregon', value: 5.1 },
    { label: 'District of Columbia', value: 5.7 }
  ],

  /* All 50 states plus the District of Columbia.
   * pop: resident population, July 1, 2024, U.S. Census Bureau
   *   (Vintage 2024 estimates, NST-EST2024-POP, released December 2024).
   * gdp: nominal GDP in millions of dollars, 2024, U.S. Bureau of
   *   Economic Analysis (GDP by state).
   * unemp: unemployment rate in percent, seasonally adjusted, August 2026,
   *   U.S. Bureau of Labor Statistics. */
  states: [
    { name: 'Alabama', pop: 5157699, gdp: 325345, unemp: 3.4 },
    { name: 'Alaska', pop: 740133, gdp: 71567, unemp: 4.3 },
    { name: 'Arizona', pop: 7582384, gdp: 570089, unemp: 4.9 },
    { name: 'Arkansas', pop: 3088354, gdp: 188340, unemp: 3.9 },
    { name: 'California', pop: 39431263, gdp: 4048108, unemp: 5.1 },
    { name: 'Colorado', pop: 5957493, gdp: 557633, unemp: 4.0 },
    { name: 'Connecticut', pop: 3675069, gdp: 356835, unemp: 5.1 },
    { name: 'Delaware', pop: 1051917, gdp: 110972, unemp: 4.7 },
    { name: 'District of Columbia', pop: 702250, gdp: 184298, unemp: 5.7 },
    { name: 'Florida', pop: 23372215, gdp: 1726710, unemp: 4.5 },
    { name: 'Georgia', pop: 11180878, gdp: 881508, unemp: 3.2 },
    { name: 'Hawaii', pop: 1446146, gdp: 117627, unemp: 2.7 },
    { name: 'Idaho', pop: 2001619, gdp: 129018, unemp: 3.6 },
    { name: 'Illinois', pop: 12710158, gdp: 1148106, unemp: 4.7 },
    { name: 'Indiana', pop: 6924275, gdp: 519517, unemp: 3.3 },
    { name: 'Iowa', pop: 3241488, gdp: 265795, unemp: 3.2 },
    { name: 'Kansas', pop: 2970606, gdp: 230522, unemp: 3.8 },
    { name: 'Kentucky', pop: 4588372, gdp: 295375, unemp: 4.7 },
    { name: 'Louisiana', pop: 4597740, gdp: 329173, unemp: 4.2 },
    { name: 'Maine', pop: 1405012, gdp: 99174, unemp: 3.2 },
    { name: 'Maryland', pop: 6263220, gdp: 546028, unemp: 4.1 },
    { name: 'Massachusetts', pop: 7136171, gdp: 778523, unemp: 4.3 },
    { name: 'Michigan', pop: 10140459, gdp: 702467, unemp: 5.0 },
    { name: 'Minnesota', pop: 5793151, gdp: 507688, unemp: 4.4 },
    { name: 'Mississippi', pop: 2943045, gdp: 158192, unemp: 3.4 },
    { name: 'Missouri', pop: 6245466, gdp: 448714, unemp: 3.5 },
    { name: 'Montana', pop: 1137233, gdp: 78441, unemp: 3.2 },
    { name: 'Nebraska', pop: 2005465, gdp: 189243, unemp: 2.9 },
    { name: 'Nevada', pop: 3267467, gdp: 269011, unemp: 4.8 },
    { name: 'New Hampshire', pop: 1409032, gdp: 119337, unemp: 2.8 },
    { name: 'New Jersey', pop: 9500851, gdp: 846000, unemp: 4.3 },
    { name: 'New Mexico', pop: 2130256, gdp: 147085, unemp: 4.7 },
    { name: 'New York', pop: 19867248, gdp: 2322139, unemp: 4.3 },
    { name: 'North Carolina', pop: 11046024, gdp: 844209, unemp: 3.5 },
    { name: 'North Dakota', pop: 796568, gdp: 80058, unemp: 2.2 },
    { name: 'Ohio', pop: 11883304, gdp: 923141, unemp: 3.3 },
    { name: 'Oklahoma', pop: 4095393, gdp: 263695, unemp: 4.3 },
    { name: 'Oregon', pop: 4272371, gdp: 330250, unemp: 5.1 },
    { name: 'Pennsylvania', pop: 13078751, gdp: 1007874, unemp: 3.7 },
    { name: 'Rhode Island', pop: 1112308, gdp: 80381, unemp: 3.7 },
    { name: 'South Carolina', pop: 5478831, gdp: 357074, unemp: 4.1 },
    { name: 'South Dakota', pop: 924669, gdp: 76796, unemp: 2.0 },
    { name: 'Tennessee', pop: 7227750, gdp: 561201, unemp: 3.4 },
    { name: 'Texas', pop: 31290831, gdp: 2769766, unemp: 4.4 },
    { name: 'Utah', pop: 3503613, gdp: 299471, unemp: 3.5 },
    { name: 'Vermont', pop: 648493, gdp: 46276, unemp: 2.6 },
    { name: 'Virginia', pop: 8811195, gdp: 761734, unemp: 3.6 },
    { name: 'Washington', pop: 7958180, gdp: 856014, unemp: 4.9 },
    { name: 'West Virginia', pop: 1769979, gdp: 106475, unemp: 4.0 },
    { name: 'Wisconsin', pop: 5960975, gdp: 453299, unemp: 3.2 },
    { name: 'Wyoming', pop: 587618, gdp: 51498, unemp: 3.0 }
  ]
};
