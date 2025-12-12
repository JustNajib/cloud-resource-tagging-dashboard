export const REQUIRED_TAGS = ["Owner", "Project", "Environment", "CostCenter"];
export const OPTIONAL_TAGS = ["Application", "DataSensitivity", "ExpiryDate"];
export const ENV_ENUM = ["dev", "test", "prod"];

export function validateResource(resource) {
  const issues = [];

  // Required tags present and non-empty
  for (const key of REQUIRED_TAGS) {
    const val = resource?.tags?.[key];
    if (val === undefined || val === null || String(val).trim() === "") {
      issues.push({ tag: key, code: "missing", message: `Missing required tag: ${key}` });
    }
  }

  // Environment enum check
  const env = resource?.tags?.Environment ?? resource?.env;
  if (!ENV_ENUM.includes(String(env || "").toLowerCase())) {
    issues.push({ tag: "Environment", code: "invalid", message: "Environment must be dev|test|prod" });
  }

  return {
    id: resource.id,
    compliant: issues.length === 0,
    issues
  };
}

export function summarize(resources) {
  const totalMonthly = resources.reduce((sum, r) => sum + (r.costMonthly || 0), 0);

  // compliance
  const validations = resources.map(validateResource);
  const compliantCount = validations.filter(v => v.compliant).length;
  const coverage = resources.length ? Math.round((compliantCount / resources.length) * 100) : 0;

  // cost by env (use tag or top-level env)
  const costByEnv = {};
  for (const r of resources) {
    const env = (r.tags?.Environment ?? r.env ?? "unknown").toLowerCase();
    costByEnv[env] = (costByEnv[env] || 0) + (r.costMonthly || 0);
  }

  // cost by cost center
  const costByCostCenter = {};
  for (const r of resources) {
    const cc = r.tags?.CostCenter ?? "unknown";
    costByCostCenter[cc] = (costByCostCenter[cc] || 0) + (r.costMonthly || 0);
  }

  return {
    totalResources: resources.length,
    compliantResources: compliantCount,
    coveragePercent: coverage,
    totalMonthlyCost: +totalMonthly.toFixed(2),
    costByEnv,
    costByCostCenter
  };
}
