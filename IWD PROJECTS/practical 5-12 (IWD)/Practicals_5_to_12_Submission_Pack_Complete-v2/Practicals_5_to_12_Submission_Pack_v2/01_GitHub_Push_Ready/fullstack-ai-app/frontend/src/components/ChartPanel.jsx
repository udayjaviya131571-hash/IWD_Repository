import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ChartPanel({ stats }) {
  const lineData = {
    labels: stats.run_labels || ['Run 1', 'Run 2', 'Run 3', 'Run 4', 'Run 5'],
    datasets: [
      {
        label: 'Model Accuracy',
        data: stats.runs || [0.74, 0.80, 0.85, 0.88, 0.91],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.14)',
        tension: 0.35,
        fill: true,
        pointRadius: 4,
      },
    ],
  };

  const barData = {
    labels: stats.labels || ['POSITIVE', 'NEUTRAL', 'NEGATIVE'],
    datasets: [
      {
        label: 'Saved Predictions',
        data: stats.counts || [0, 0, 0],
        backgroundColor: ['#16a34a', '#64748b', '#dc2626'],
        borderRadius: 6,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
    },
  };

  return (
    <div className="charts-grid">
      <div className="card">
        <h3>Accuracy Across Evaluation Runs</h3>
        <div className="chart-box">
          <Line
            data={lineData}
            options={{
              ...commonOptions,
              scales: { y: { min: 0.5, max: 1.0 } },
            }}
          />
        </div>
      </div>

      <div className="card">
        <h3>Sentiment Class Distribution (Live DB)</h3>
        <div className="chart-box">
          <Bar data={barData} options={commonOptions} />
        </div>
      </div>
    </div>
  );
}
