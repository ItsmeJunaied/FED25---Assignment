'use client';

import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import type { Chart as ChartType } from 'chart.js';

interface BarChartProps {
  data: number[];
  labels: string[];
  highlightIndex?: number;
}

export function BarChart({ data, labels, highlightIndex }: BarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartType | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const backgroundColors = data.map((_, index) => 
      index === highlightIndex ? '#3758F9' : '#F2F4F7'
    );

    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: backgroundColors,
            borderColor: backgroundColors,
            borderWidth: 0,
            barThickness: 30,
            maxBarThickness: 40,
            categoryPercentage: 0.6,
            barPercentage: 0.6,
            borderRadius: { topLeft: 10, topRight: 10, bottomLeft: 0, bottomRight: 0 },
            borderSkipped: 'bottom',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          x: {
            display: true,
            grid: {
              display: false,
            },
            ticks: {
              color: '#6b7280',
              font: {
                size: 12,
              },
            },
          },
          y: {
            display: true,
            grid: {
              display: true,
              color: '#F2F4F7',
            },
            border: {
              display: false,
            },
            ticks: {
              color: '#6b7280',
              font: {
                size: 12,
              },
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [data, labels, highlightIndex]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

interface LineChartProps {
  data: number[];
  labels: string[];
  secondaryData?: number[];
}

export function LineChart({ data, labels, secondaryData }: LineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartType | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Primary',
            data,
            borderColor: '#60A5FA',
            backgroundColor: 'rgba(96, 165, 250, 0.15)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4,
          },
          ...(secondaryData ? [{
            label: 'Secondary',
            data: secondaryData,
            borderColor: '#7C3AED',
            backgroundColor: 'rgba(124, 58, 237, 0.10)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4,
          }] : []),
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        scales: {
          x: {
            display: true,
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: '#6b7280',
              font: { size: 12 },
            },
          },
          y: {
            display: true,
            grid: { display: true, color: '#F2F4F7' },
            border: { display: false },
            ticks: {
              color: '#6b7280',
              font: { size: 12 },
              stepSize: 200,
            },
            min: 0,
            max: 1000,
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [data, labels, secondaryData]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string;
}

export function ProgressRing({ 
  percentage, 
  size = 140, 
  strokeWidth = 12, 
  color = '#3b82f6',
  backgroundColor = '#e5e7eb'
}: ProgressRingProps) {
  const isSmall = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
  const finalSize = isSmall ? Math.max(96, Math.floor(size * 0.75)) : size;
  const finalStroke = isSmall ? Math.max(8, Math.floor(strokeWidth * 0.75)) : strokeWidth;
  const width = finalSize * 2;
  const height = finalSize * 1.2;
  const padding = finalStroke;
  
  const centerX = width / 2;
  const centerY = height - padding;
  const radius = width / 2 - padding;
  
  const bgStartX = centerX - radius;
  const bgStartY = centerY;
  const bgEndX = centerX + radius;
  const bgEndY = centerY;
  
  const bgPath = `M ${bgStartX} ${bgStartY} A ${radius} ${radius} 0 0 1 ${bgEndX} ${bgEndY}`;
  
  const clamped = Math.max(0, Math.min(100, percentage));
  const angle = Math.PI * (1 - clamped / 100);
  const progressEndX = centerX + radius * Math.cos(angle);
  const progressEndY = centerY - radius * Math.sin(angle);
  
  const progressPath = `M ${bgStartX} ${bgStartY} A ${radius} ${radius} 0 0 1 ${progressEndX} ${progressEndY}`;

  return (
    <div className="relative" style={{ width, height: height + 40 }}>
      <svg
        width={width}
        height={height + 40}
        viewBox={`0 0 ${width} ${height + 40}`}
      >
        <path
          d={bgPath}
          stroke={backgroundColor}
          strokeWidth={finalStroke}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={progressPath}
          stroke={color}
          strokeWidth={finalStroke}
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute top-28 left-1/2 transform -translate-x-1/2">
        <div className="text-center flex flex-col items-center">
          <div className="text-[36px] font-bold text-gray-900">{percentage.toFixed(1)}%</div>
          <div className="text-[14px] bg-[#ECFDF3] rounded-2xl px-2 py-1 w-fit text-green-600">+10%</div>
        </div>
      </div>
    </div>
  );
}