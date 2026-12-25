import { useEffect, useState } from "react";
import api from "./services/api";

const emptyInsights = {
  total: 0,
  active: 0,
  successRate: 0,
  interviewRate: 0,
  statusCounts: {},
  topRole: null,
  topLocation: null,
  topJobType: null,
  nextAction: "Add your first application to begin building career insights."
};

export default function Insights({ onDashboard }) {
  const [insights, setInsights] = useState(emptyInsights);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/applications/insights")
      .then(({ data }) => setInsights(data))
      .catch(() => setError("Unable to load career insights."));
  }, []);

  const status = insights.statusCounts || {};

  return (
    <section className="insights-page">
      <div className="insights-heading">
        <div>
          <h1>Career Insights</h1>
          <p>Clear, private analysis based only on applications in your dashboard.</p>
        </div>
        <button className="primary-button" onClick={onDashboard}>
          Go to Dashboard
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid insights-grid">
        <div className="stat-card">
          <span>Total applications</span>
          <h2>{insights.total}</h2>
          <p>Tracked in your dashboard</p>
        </div>
        <div className="stat-card">
          <span>Active applications</span>
          <h2>{insights.active}</h2>
          <p>Applied or interview stage</p>
        </div>
        <div className="stat-card">
          <span>Interview rate</span>
          <h2>{insights.interviewRate}%</h2>
          <p>Applications that reached interview</p>
        </div>
        <div className="stat-card">
          <span>Success rate</span>
          <h2>{insights.successRate}%</h2>
          <p>Applications marked selected</p>
        </div>
      </div>

      <div className="insights-layout">
        <div className="applications-section">
          <h2>Your focus areas</h2>
          <div className="focus-list">
            <div><span>Most applied role</span><strong>{insights.topRole || "No data yet"}</strong></div>
            <div><span>Most applied location</span><strong>{insights.topLocation || "No data yet"}</strong></div>
            <div><span>Preferred job type</span><strong>{insights.topJobType || "No data yet"}</strong></div>
          </div>
        </div>

        <div className="applications-section">
          <h2>Application status</h2>
          <div className="status-summary">
            {["Applied", "Interview", "Selected", "Rejected"].map((label) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{status[label] || 0}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="insight-action">
        <span>Suggested next step</span>
        <h2>{insights.nextAction}</h2>
      </div>
    </section>
  );
}
