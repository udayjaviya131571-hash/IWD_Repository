import { useEffect, useState } from 'react';
import api from '../services/api';
import StatCard from '../components/StatCard';
import ChartPanel from '../components/ChartPanel';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [statsRes, predRes] = await Promise.all([
        api.get('/stats'),
        api.get('/predictions'),
      ]);
      setStats(statsRes.data);
      setRecent((predRes.data.items || []).slice(0, 6));
    } catch {
      setError('Could not load dashboard metrics. Make sure the Flask backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <div className="card">Loading performance dashboard...</div>;
  if (error) return <div className="alert-error">{error}</div>;

  const cm = stats.confusion_matrix;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Model Performance Dashboard (Experiment 7)</h2>
          <p className="muted-note">Live statistics fetched from GET /api/stats and MongoDB</p>
        </div>
        <button className="btn btn-secondary" onClick={loadData}>Refresh Metrics</button>
      </div>

      <div className="stats-row">
        <StatCard title="Total Predictions" value={stats.total_predictions} subtitle={`${stats.sentiment_predictions} text · ${stats.image_predictions} image`} accent="blue" />
        <StatCard title="Model Accuracy" value={`${(stats.accuracy * 100).toFixed(1)}%`} subtitle={`F1 Score: ${(stats.f1_score * 100).toFixed(1)}%`} accent="green" />
        <StatCard title="Precision / Recall" value={`${(stats.precision * 100).toFixed(0)}% / ${(stats.recall * 100).toFixed(0)}%`} subtitle="Evaluation benchmark" accent="purple" />
        <StatCard title="Avg Confidence" value={`${(stats.avg_confidence * 100).toFixed(1)}%`} subtitle={`DB: ${stats.database}`} accent="amber" />
      </div>

      <ChartPanel stats={stats} />

      <div className="two-col">
        <div className="card">
          <h3>Confusion Matrix</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Actual \ Predicted</th>
                {cm.labels.map((lbl) => <th key={lbl}>{lbl}</th>)}
              </tr>
            </thead>
            <tbody>
              {cm.matrix.map((row, idx) => (
                <tr key={cm.labels[idx]}>
                  <td><strong>{cm.labels[idx]}</strong></td>
                  {row.map((val, cIdx) => (
                    <td key={cIdx} className={idx === cIdx ? 'cm-diag' : 'cm-off'}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Recent Predictions</h3>
          {recent.length === 0 ? (
            <p className="muted-note">No predictions yet.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Input</th>
                  <th>Label</th>
                  <th>Conf.</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((item) => (
                  <tr key={item.id}>
                    <td><span className="type-tag">{item.type}</span></td>
                    <td className="truncate-cell">{item.input}</td>
                    <td><strong>{item.label}</strong></td>
                    <td>{(item.confidence * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
