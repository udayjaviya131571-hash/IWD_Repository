import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Sentiment from './pages/Sentiment';
import ImageClassifier from './pages/ImageClassifier';
import History from './pages/History';
import api from './services/api';

export default function App() {
  const [health, setHealth] = useState({ status: 'checking', database: '...' });

  useEffect(() => {
    api
      .get('/health')
      .then((res) => setHealth(res.data))
      .catch(() => setHealth({ status: 'offline', database: 'disconnected' }));
  }, []);

  return (
    <div className="app-shell">
      <Navbar health={health} />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home health={health} />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/sentiment" element={<Sentiment />} />
            <Route path="/image" element={<ImageClassifier />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
