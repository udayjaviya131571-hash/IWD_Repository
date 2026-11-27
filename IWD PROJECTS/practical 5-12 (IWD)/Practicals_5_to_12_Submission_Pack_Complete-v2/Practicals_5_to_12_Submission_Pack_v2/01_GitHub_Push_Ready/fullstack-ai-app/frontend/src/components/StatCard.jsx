export default function StatCard({ title, value, subtitle, accent = 'blue' }) {
  return (
    <div className={`stat-card accent-${accent}`}>
      <p className="stat-title">{title}</p>
      <h3 className="stat-value">{value}</h3>
      {subtitle && <p className="stat-sub">{subtitle}</p>}
    </div>
  );
}
