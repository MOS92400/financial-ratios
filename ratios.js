// Financial statement ratios. No page code here, so it can be tested with Node.
(function (root) {
  "use strict";
  function div(a, b) { return b === 0 || !isFinite(a / b) ? null : a / b; }

  // better: "up" when a higher value is usually good, "down" when a lower one is, "" when it depends.
  var RATIOS = [
    ["liquidity", "current", "x", "", function (y) { return div(y.currentAssets, y.currentLiabilities); }],
    ["liquidity", "quick", "x", "", function (y) { return div(y.currentAssets - y.inventory, y.currentLiabilities); }],
    ["profitability", "grossMargin", "%", "up", function (y) { return div(y.revenue - y.cogs, y.revenue); }],
    ["profitability", "netMargin", "%", "up", function (y) { return div(y.netIncome, y.revenue); }],
    ["profitability", "roa", "%", "up", function (y) { return div(y.netIncome, y.totalAssets); }],
    ["profitability", "roe", "%", "up", function (y) { return y.equity > 0 ? div(y.netIncome, y.equity) : null; }],
    ["leverage", "debtRatio", "%", "", function (y) { return div(y.totalLiabilities, y.totalAssets); }],
    ["leverage", "interestCover", "x", "up", function (y) { return div(y.ebit, y.interest); }],
    ["efficiency", "assetTurnover", "x", "up", function (y) { return div(y.revenue, y.totalAssets); }],
    ["efficiency", "inventoryDays", "days", "down", function (y) { return y.cogs > 0 ? y.inventory / y.cogs * 365 : null; }]
  ];

  // Balance sheet equation: assets = liabilities + equity.
  function gap(y) { return y.totalAssets - y.totalLiabilities - y.equity; }

  function compare(before, after) {
    return RATIOS.map(function (r) {
      var a = r[4](before), b = r[4](after), d = a === null || b === null ? null : b - a;
      var trend = d === null || Math.abs(d) < 1e-9 || !r[3] ? "" : (d > 0) === (r[3] === "up") ? "better" : "worse";
      return { group: r[0], id: r[1], unit: r[2], before: a, after: b, change: d, trend: trend };
    });
  }

  var api = { RATIOS: RATIOS, compare: compare, gap: gap };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Ratios = api;
})(this);
