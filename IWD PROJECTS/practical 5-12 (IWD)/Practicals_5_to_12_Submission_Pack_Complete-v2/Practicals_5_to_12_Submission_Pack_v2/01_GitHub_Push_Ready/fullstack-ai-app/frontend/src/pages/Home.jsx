import { Link } from 'react-router-dom';

const experiments = [
  { exp: 'Exp 5', title: 'Flask Sentiment API + MongoDB', desc: 'REST endpoints (/predict, /api/sentiment, CRUD) with JSON validation & PyMongo.', to: '/sentiment' },
  { exp: 'Exp 6', title: 'React → Flask Integration', desc: 'Axios API client, controlled forms, loading states, and error handling.', to: '/sentiment' },
  { exp: 'Exp 7', title: 'Model Performance Dashboard', desc: 'Live Chart.js Line & Bar charts, evaluation metrics, and confusion matrix.', to: '/dashboard' },
  { exp: 'Exp 8', title: 'Image Classification UI', desc: 'Multipart file upload, Pillow validation & decoding, and top-3 class scores.', to: '/image' },
  { exp: 'Exp 9', title: 'Web Speech API', desc: 'Browser speech-to-text microphone input connected directly to sentiment analysis.', to: '/sentiment' },
  { exp: 'Exp 10', title: 'Integrated App + History', desc: 'Multi-page React Router app with full MongoDB Create/Read/Update/Delete.', to: '/history' },
];

export default function Home({ health }) {
  return (
    <div className="page">
      <div className="hero-card">
        <h2>Welcome to the Intelligent Web Dashboard</h2>
        <p>
          Complete full-stack AI web application built with <strong>React + Vite</strong>,{' '}
          <strong>Flask REST API</strong>, and <strong>MongoDB</strong> — covering Practicals 5 through 12
          including Docker and Cloud Deployment configs.
        </p>
        <div className="hero-actions">
          <Link to="/sentiment" className="btn btn-primary">Try Sentiment &amp; Voice AI</Link>
          <Link to="/dashboard" className="btn btn-secondary">Open Analytics Dashboard</Link>
        </div>
        <p className="muted-note">
          Backend status: <strong>{health.status}</strong> | Storage: <strong>{health.database}</strong>
        </p>
      </div>

      <div className="cards-grid">
        {experiments.map((item) => (
          <Link key={item.exp} to={item.to} className="feature-card">
            <span className="exp-badge">{item.exp}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
