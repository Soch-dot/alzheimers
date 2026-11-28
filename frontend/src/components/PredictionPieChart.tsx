import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import type { RiskLevel } from '../ml/predict';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale);

interface PredictionPieChartProps {
  probability: number;
  riskLevel: RiskLevel;
}

export const PredictionPieChart: React.FC<PredictionPieChartProps> = ({
  probability,
  riskLevel,
}) => {
  const chartRef = useRef<ChartJS<'pie'>>(null);
  const [isLight, setIsLight] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light'
  );

  useEffect(() => {
    const el = document.documentElement;
    const sync = () => setIsLight(el.dataset.theme === 'light');
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(el, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  const riskPct = Math.max(0, Math.min(100, probability * 100));
  const baselinePct = Math.max(0, 100 - riskPct);

  const riskColor =
    riskLevel === 'High'
      ? { bg: 'rgba(244, 63, 94, 0.85)', border: 'rgba(244, 63, 94, 1)' }
      : riskLevel === 'Moderate'
        ? { bg: 'rgba(251, 191, 36, 0.85)', border: 'rgba(245, 158, 11, 1)' }
        : { bg: 'rgba(16, 185, 129, 0.85)', border: 'rgba(16, 185, 129, 1)' };

  const data = {
    labels: [
      `Risk (${riskPct.toFixed(1)}%)`,
      `Low-Risk Margin (${baselinePct.toFixed(1)}%)`,
    ],
    datasets: [
      {
        label: 'Probability',
        data: [riskPct, baselinePct],
        backgroundColor: [
          riskColor.bg,
          isLight ? 'rgba(148, 163, 184, 0.35)' : 'rgba(255, 255, 255, 0.14)',
        ],
        borderColor: [
          riskColor.border,
          isLight ? 'rgba(100, 116, 139, 0.55)' : 'rgba(255, 255, 255, 0.3)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1000,
      easing: 'easeInOutQuart' as const,
    },
    plugins: {
      legend: {
        display: true,
        position: 'bottom' as const,
        labels: {
          color: isLight ? '#1e293b' : '#e2e8f0',
          padding: 14,
          boxWidth: 12,
          font: {
            size: 12,
            weight: 'bold' as const,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        titleColor: '#ffffff',
        bodyColor: '#e2e8f0',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (context: { label?: string; parsed?: number }) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ${value.toFixed(1)}%`;
          },
        },
      },
    },
    elements: {
      arc: { borderRadius: 6 },
    },
  };

  useEffect(() => {
    chartRef.current?.update();
  }, [probability, riskLevel, isLight]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="relative w-[240px] h-[270px] mx-auto"
    >
      <Pie ref={chartRef} data={data} options={options} />
    </motion.div>
  );
};
