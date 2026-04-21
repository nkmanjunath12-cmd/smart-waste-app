import React from "react";

const villages = [
  { name: "Village A", count: 27, color: "#facc15" },
  { name: "Village B", count: 23, color: "#facc15" },
  { name: "Village C", count: 25, color: "#facc15" },
  { name: "Village D", count: 31, color: "#ef4444" },
  { name: "Village E", count: 11, color: "#22c55e" },
  { name: "Village F", count: 30, color: "#ef4444" },
];

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>Smart Waste Collection</h1>

      <div className="village-grid">
        {villages.map((v, i) => (
          <div
            key={i}
            className="village-card"
            style={{ background: v.color }}
          >
            <h3>{v.name}</h3>
            <p>{v.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;