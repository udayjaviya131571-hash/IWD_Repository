import { useEffect, useState } from 'react';
import api from '../services/api';

export default function History() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchHistory() {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/predictions');
      setItems(res.data.items || []);
    } catch {
      setError('Failed to fetch saved predictions from backend.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHistory();
  }, []);

  async function handleDelete(id) {
    try {
      await api.delete(`/predictions/${id}`);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError('Could not delete record.');
    }
  }

  async function handleCycleLabel(item) {
    const order = ['POSITIVE', 'NEUTRAL', 'NEGATIVE'];
    const nextLabel = order[(order.indexOf(item.label) + 1) % order.length];
    try {
      const res = await api.put(`/predictions/${item.id}`, { label: nextLabel });
      setItems((prev) => prev.map((row) => (row.id === item.id ? res.data : row)));
    } catch {
      setError('Could not update record.');
    }
  }

  const visible = items.filter((item) => (filter === 'all' ? true : item.type === filter));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Prediction History &amp; MongoDB CRUD (Experiment 10)</h2>
          <p className="muted-note">Read, update, and delete saved predictions stored in MongoDB</p>
        </div>
        <div className="action-row">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="select-box">
            <option value="all">All Types</option>
            <option value="sentiment">Sentiment Only</option>
            <option value="image">Image Only</option>
          </select>
          <button className="btn btn-secondary" onClick={fetchHistory}>Refresh</button>
        </div>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="card">
        {loading ? (
          <p>Loading records...</p>
        ) : visible.length === 0 ? (
          <p className="muted-note">No records found. Run a sentiment or image prediction first.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Input</th>
                <th>Label</th>
                <th>Confidence</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.id}>
                  <td><span className="type-tag">{item.type}</span></td>
                  <td className="truncate-cell">{item.input}</td>
                  <td><strong>{item.label}</strong></td>
                  <td>{(item.confidence * 100).toFixed(1)}%</td>
                  <td className="action-cell">
                    {item.type === 'sentiment' && (
                      <button className="chip-btn" onClick={() => handleCycleLabel(item)}>
                        Toggle Label
                      </button>
                    )}
                    <button className="chip-btn danger" onClick={() => handleDelete(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
