export default function Navbar({ health }) {
  const isOnline = health.status === 'ok';
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-dot" />
        <div>
          <h1>Intelligent Web Dashboard</h1>
          <span className="brand-sub">React + Flask + MongoDB | Experiments 5–12</span>
        </div>
      </div>
      <div className="navbar-status">
        <span className={`status-pill ${isOnline ? 'online' : 'offline'}`}>
          API: {isOnline ? 'Online' : health.status}
        </span>
        <span className="status-pill neutral">
          DB: {health.database || 'checking'}
        </span>
      </div>
    </header>
  );
}
