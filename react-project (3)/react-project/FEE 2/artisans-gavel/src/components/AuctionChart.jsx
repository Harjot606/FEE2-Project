import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// We must register the components we're using from Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const data = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
  datasets: [
    {
      label: 'Overall Growth',
      data: [12, 19, 25, 35, 42, 55, 68, 75],
      backgroundColor: 'rgba(75, 192, 192, 0.6)',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 1,
      order: 2,
    },
    {
      label: 'Trend Line',
      data: [12, 19, 25, 35, 42, 55, 68, 75],
      type: 'line',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 3,
      fill: false,
      pointRadius: 0,
      tension: 0.4,
      order: 1,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: { display: false },
    title: {
      display: true,
      text: 'Auction Growth Trend',
      color: '#333',
      font: { size: 18, weight: 'normal' },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#333' },
    },
    y: {
      beginAtZero: true,
      grid: { color: '#ddd' },
      ticks: { color: '#333' },
    },
  },
  maintainAspectRatio: true,
  aspectRatio: 2,
};

function AuctionChart() {
  return <Bar options={options} data={data} />;
}

export default AuctionChart;