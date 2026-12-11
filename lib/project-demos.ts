export const projectDemos: Record<string, { scope: string; source?: string }> = {
  "medicore-suite": { scope: "Register synthetic encounters, update billing and issue sample inventory. Billing records stay in this browser.", source: "Hospital-Suite-powered-by-elprottoy" },
  "cashflow-cynex-rcm-dashboard": { scope: "Enter test claims, update collection status and compare balances. Use fabricated claim IDs.", source: "CashFlow-Cynex-Revenue-Cycle-Dashboard" },
  spendox: { scope: "Log, categorize and delete sample expenses. Entries stay in this browser." },
  "eduverse-portal": { scope: "Take the practice quiz and reserve a sample training session." },
  "raid-or-run": { scope: "Two players take turns in a six-round survival game on one device." },
  arlearnhub: { scope: "Practice object placement controls in a browser preview using scale, rotation and color." },
  "krishoker-shor": { scope: "Adjust simulated soil readings and see threshold alerts.", source: "Krishoker-Shor-" },
  "aquasmart-feeder": { scope: "Schedule a timed portion and watch the simulated hopper update." },
  routeiq: { scope: "Adjust simulated corridor speeds and compare calculated travel times." },
  orbisvoice: { scope: "Enter sample room commands to control simulated lights." },
  "autotrade-ai": { scope: "Run a paper backtest with synthetic prices, no trading integration, and zero modeled fees." },
  climateiq: { scope: "Fit a simple linear trend to sample temperatures and generate three practice forecasts." },
  mediscreen: { scope: "Compare pasted sample text against skills using keyword matching." },
  visigate: { scope: "Test badge-based access decisions using fictional IDs in a simulated entry log." },
};

export const demoRepository = "https://github.com/elprottoy-dev/cynexsys/tree/main/components/project-demos";

export const projectWorkspaces: Partial<Record<string, string>> = {
  spendox: "Expense tracker",
  climateiq: "Temperature forecasting",
  routeiq: "Corridor analysis",
  "eduverse-portal": "Learning workspace",
  "aquasmart-feeder": "Feeding schedule planner",
  "cashflow-cynex-rcm-dashboard": "Claim reconciliation",
  "krishoker-shor": "Soil moisture monitoring",
  "autotrade-ai": "Paper backtesting",
};
