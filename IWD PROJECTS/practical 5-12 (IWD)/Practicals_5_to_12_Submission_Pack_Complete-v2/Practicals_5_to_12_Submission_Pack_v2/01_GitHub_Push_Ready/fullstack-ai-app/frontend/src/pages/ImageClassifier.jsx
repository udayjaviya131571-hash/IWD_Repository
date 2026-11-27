import { useState } from 'react';
import api from '../services/api';
import FileUploader from '../components/FileUploader';

export default function ImageClassifier() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleFileSelect(selected) {
    setError('');
    setPrediction(null);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  }

  async function handleClassify() {
    if (!file) {
      setError('Please select an image first.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setLoading(true);
    setError('');
    try {
      const res = await api.post('/classify', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setPrediction(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Image classification failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Image Classification Interface (Experiment 8)</h2>
          <p className="muted-note">Uploads multipart/form-data to Flask → Pillow validation → JSON prediction</p>
        </div>
      </div>

      <div className="card stack">
        <FileUploader
          previewUrl={previewUrl}
          fileName={file?.name || ''}
          onFileSelect={handleFileSelect}
        />

        <div className="action-row">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleClassify}
            disabled={loading || !file}
          >
            {loading ? 'Classifying...' : 'Classify Image'}
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {prediction && (
          <div className="result-card">
            <div className="result-top">
              <h3>{prediction.label}</h3>
              <strong>{(prediction.confidence * 100).toFixed(2)}% confidence</strong>
            </div>

            <div className="stack-sm">
              {prediction.top_predictions?.map((item) => (
                <div key={item.label} className="pred-row">
                  <span>{item.label}</span>
                  <span>{(item.confidence * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>

            {prediction.metadata && (
              <p className="muted-note">
                Image: {prediction.metadata.width}×{prediction.metadata.height}px ·{' '}
                {prediction.metadata.format} · {prediction.metadata.size_kb} KB
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
