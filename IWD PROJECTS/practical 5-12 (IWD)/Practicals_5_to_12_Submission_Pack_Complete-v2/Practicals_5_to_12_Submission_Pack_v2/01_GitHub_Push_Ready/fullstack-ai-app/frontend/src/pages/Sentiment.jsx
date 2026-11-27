import { useState } from 'react';
import api from '../services/api';
import VoiceInput from '../components/VoiceInput';

const QUICK_SAMPLES = [
  'I really enjoyed this product, it works smoothly!',
  'I am very disappointed with the poor service.',
  'The application works as expected.',
];

export default function Sentiment() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!text.trim()) {
      setError('Please enter or speak some text before analyzing.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/sentiment', { text });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Request failed. Check if Flask backend is running.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Sentiment Analysis &amp; Voice Input (Experiments 5, 6 &amp; 9)</h2>
          <p className="muted-note">Type text or use your microphone, then send POST /api/sentiment to Flask</p>
        </div>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="stack">
          <label htmlFor="sentiment-text"><strong>Input Text</strong></label>
          <textarea
            id="sentiment-text"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a sentence or click Voice Input (Mic) to dictate..."
          />

          <div className="action-row">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Analyzing...' : 'Analyze Sentiment'}
            </button>
            <VoiceInput onTranscript={(spoken) => setText(spoken)} />
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setText('');
                setResult(null);
                setError('');
              }}
            >
              Clear
            </button>
          </div>
        </form>

        <div className="samples-row">
          <span className="muted-note">Quick samples:</span>
          {QUICK_SAMPLES.map((sample) => (
            <button
              key={sample}
              type="button"
              className="chip-btn"
              onClick={() => setText(sample)}
            >
              {sample.slice(0, 34)}...
            </button>
          ))}
        </div>

        {error && <div className="alert-error">{error}</div>}

        {result && (
          <div className="result-card">
            <div className="result-top">
              <span className={`sentiment-badge ${result.sentiment.toLowerCase()}`}>
                {result.sentiment}
              </span>
              <strong>Confidence: {(result.confidence * 100).toFixed(2)}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.round(result.confidence * 100)}%` }}
              />
            </div>
            <p className="muted-note">
              Saved to database · Engine: <code>{result.engine}</code>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
