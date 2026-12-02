function MetricCard({ title, value }) {
  return (
    <div className="metric-card">
      <span className="metric-title">{title}</span>
      <span className="metric-value">{value}</span>
    </div>
  );
}

export default MetricCard;