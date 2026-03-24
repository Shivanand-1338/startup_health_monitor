
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [analysis, setAnalysis] = useState({});

  const fetchData = async () => {
    try {
      const metrics = await axios.get("http://127.0.0.1:8000/metrics");
      setData(metrics.data);

      const alertsRes = await axios.get("http://127.0.0.1:8000/alerts");
      setAlerts(alertsRes.data.alerts || []);

      const analyze = await axios.post(
        "http://127.0.0.1:8000/analyze",
        metrics.data
      );
      setAnalysis(analyze.data || {});
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{
      padding: "30px",
      fontFamily: "Arial",
      background: "#0f172a",
      minHeight: "100vh",
      color: "white"
    }}>
      <h1 style={{ textAlign: "center" }}>Startup Health Monitor</h1>

      {/* KPI Cards */}
      <div style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        marginTop: "30px"
      }}>
        <Card title="Users 👥" value={data.users || 0} />
        <Card title="Revenue 💰" value={`₹${data.revenue || 0}`} />
        <Card title="Errors ⚠️" value={data.errors || 0} />
      </div>

      {/* Risk */}
      <h2 style={{ textAlign: "center", marginTop: "30px" }}>
        Risk Level:
        <span style={{
          marginLeft: "10px",
          color: getColor(analysis?.risk),
          fontWeight: "bold"
        }}>
          {analysis?.risk || "LOW"}
        </span>
      </h2>

      {/* Suggestions */}
      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <h3>💡 Suggestions</h3>
        {analysis?.suggestions?.length > 0 ? (
          analysis.suggestions.map((s, i) => (
            <p key={i}>{s}</p>
          ))
        ) : (
          <p style={{ color: "gray" }}>No suggestions</p>
        )}
      </div>

      {/* Alerts */}
      <div style={{ marginTop: "40px" }}>
        <h3 style={{ textAlign: "center" }}>🚨 Alerts</h3>

        {alerts.length === 0 ? (
          <p style={{ textAlign: "center", color: "lightgreen" }}>
            ✅ System Stable
          </p>
        ) : (
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "600px",
            margin: "auto"
          }}>
            {alerts.slice().reverse().map((a, i) => (
              <div key={i} style={{
                background: "#1e293b",
                padding: "15px",
                borderRadius: "10px",
                borderLeft: "5px solid red"
              }}>
                {a.alerts.join(" • ")}
                <br />
                <small style={{ color: "gray" }}>{a.time}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{
      padding: "20px",
      background: "#1e293b",
      borderRadius: "15px",
      width: "180px",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    }}>
      <h4 style={{ color: "#94a3b8" }}>{title}</h4>
      <p style={{ fontSize: "22px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

function getColor(risk) {
  if (risk === "HIGH") return "red";
  if (risk === "MEDIUM") return "orange";
  return "green";
}

export default App;