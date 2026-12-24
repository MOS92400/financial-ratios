# Financial ratios

[![tests](https://github.com/MOS92400/financial-ratios/actions/workflows/tests.yml/badge.svg)](https://github.com/MOS92400/financial-ratios/actions/workflows/tests.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Enter eleven lines from a company's income statement and balance sheet for two years. The page gives ten ratios, explains each formula and says what got better or worse. English and French.

Try it: https://mos92400.github.io/financial-ratios/

## Ratios

- Liquidity: current ratio, quick ratio
- Profitability: gross margin, net margin, return on assets, return on equity
- Leverage: debt ratio, interest cover
- Efficiency: asset turnover, days of inventory

The page also checks that assets = liabilities + equity and shows the gap if they don't match.

## Limits

Balance sheet figures are taken at the end of the year. Some textbooks use the average of the two years, which gives different values. Ratios only say something when you compare them with another year or with companies in the same industry. The page doesn't fit banks or insurers.

The numbers shown when you open the page are invented.

Tests: `node --test` with Node.js 20 or later.

The project started from a financial accounting course. MIT license.

## About this project

Part of a set of open projects covering one university subject each, listed at
[subjects explained](https://github.com/MOS92400/subjects-explained). Field: Financial reporting.

**Keywords:** financial statement analysis, liquidity ratio, profitability, leverage, current ratio, return on equity, accounting coursework.

## License

MIT. See [LICENSE](LICENSE).
