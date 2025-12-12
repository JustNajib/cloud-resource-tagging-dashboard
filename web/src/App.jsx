import { useEffect, useMemo, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const API = "http://localhost:4000";

export default function App() {
  const [resources, setResources] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/resources`).then(r => r.json()).then(setResources).catch(console.error);
    fetch(`${API}/api/summary`).then(r => r.json()).then(setSummary).catch(console.error);
  }, []);

  const byEnv = useMemo(() => {
    return (summary?.costByEnv) || {};
  }, [summary]);

  const chartData = useMemo(() => ({
    labels: Object.keys(byEnv),
    datasets: [{ label: "Monthly cost by env ($)", data: Object.values(byEnv) }]
  }), [byEnv]);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <h1>Cloud Resource Tagging Dashboard</h1>
      <p style={{ marginTop: 4 }}>Minimal scaffold. API → /api/resources, /api/summary</p>

      <section style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", marginTop: 16 }}>
        <KPI label="Resources" value={summary?.totalResources ?? 0} />
        <KPI label="Compliant" value={summary?.compliantResources ?? 0} />
        <KPI label="Coverage" value={(summary?.coveragePercent ?? 0) + "%"} />
        <KPI label="Monthly Cost" value={`$${(summary?.totalMonthlyCost ?? 0).toFixed?.(2) || (summary?.totalMonthlyCost ?? 0)}`} />
      </section>

      <section style={{ maxWidth: 720, marginTop: 24 }}>
        <Bar data={chartData} />
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Resources</h2>
        <ul>
          {resources.map(r => {
            const required = ["Owner", "Project", "Environment", "CostCenter"];
            const missing = required.filter(k => !r.tags?.[k] || String(r.tags[k]).trim() === "");
            return (
              <li key={r.id} style={{ marginBottom: 8 }}>
                <code>{r.id}</code> • {r.type} • {r.env} • ${r.costMonthly?.toFixed(2)}
                {missing.length ? (
                  <span style={{ color: "crimson" }}> — Missing tags: {missing.join(", ")}</span>
                ) : (
                  <span style={{ color: "green" }}> — Tags complete</span>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

function KPI({ label, value }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 10, padding: 12 }}>
      <div style={{ fontSize: 12, color: "#555" }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
