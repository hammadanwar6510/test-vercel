"use client";

import { useState } from "react";

// Chart datasets grouped with labels
const chartTabs = [
  {
    label: "24H",
    data: [
      { time: "8:00PM", value: 24.0 },
      { time: "12:00AM", value: 26.5 },
      { time: "4:00AM", value: 28.8 },
      { time: "8:00AM", value: 26.0 },
      { time: "12:00PM", value: 30.2 },
    ],
  },
  {
    label: "7D",
    data: [
      { time: "Mon", value: 25 },
      { time: "Tue", value: 26.2 },
      { time: "Wed", value: 27.8 },
      { time: "Thu", value: 29.1 },
      { time: "Fri", value: 30.3 },
    ],
  },
  {
    label: "30D",
    data: [
      { time: "1 Aug", value: 23.5 },
      { time: "10 Aug", value: 26.8 },
      { time: "20 Aug", value: 28.0 },
      { time: "30 Aug", value: 29.5 },
    ],
  },
  {
    label: "90D",
    data: [
      { time: "Jul", value: 22.5 },
      { time: "Aug", value: 26.5 },
      { time: "Sep", value: 30.5 },
    ],
  },
];
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

// Points extracted from your SVG path
const svgPoints = [
  { x: 0, y: 123 },
  { x: 3.16543, y: 123 },
  { x: 5.83085, y: 113.712 },
  { x: 8.94051, y: 112.712 },
  { x: 13.8271, y: 88.3446 },
  { x: 17.8253, y: 87.1786 },
  { x: 22.2676, y: 91.052 },
  { x: 27.5985, y: 54.1476 },
  { x: 29.3754, y: 59.021 },
  { x: 35.1505, y: 43.8593 },
  { x: 37.3717, y: 54.1476 },
  { x: 42.2583, y: 42.8593 },
  { x: 48.0334, y: 34.6539 },
  { x: 51.1431, y: 61.7285 },
  { x: 56.9182, y: 85.0126 },
  { x: 61.3605, y: 97.4669 },
  { x: 71.1338, y: 73.6413 },
  { x: 78.6858, y: 77.9732 },
  { x: 86.6821, y: 75.2658 },
  { x: 90.236, y: 70.3924 },
  { x: 94.2341, y: 77.9732 },
  { x: 101.786, y: 52.0646 },
  { x: 110.227, y: 52.0646 },
  { x: 118.223, y: 72.0168 },
  { x: 125.331, y: 72.5583 },
  { x: 131.55, y: 68.3094 },
  { x: 141.323, y: 20.1166 },
  { x: 152.429, y: 54.1476 },
  { x: 160.87, y: 50.3572 },
  { x: 167.533, y: 45.4838 },
  { x: 176.862, y: 15.7017 },
  { x: 182.637, y: 24.9901 },
  { x: 187.968, y: 32.0295 },
  { x: 196.853, y: 33.6539 },
  { x: 202.628, y: 34.6539 },
  { x: 210.624, y: 37.4444 },
  { x: 219.509, y: 55.3136 },
  { x: 227.061, y: 44.4008 },
  { x: 234.169, y: 40.1518 },
  { x: 243.054, y: 44.4008 },
  { x: 256.381, y: 11.9113 },
  { x: 265.71, y: 36.8199 },
  { x: 278.148, y: 62.8115 },
  { x: 290.143, y: 72.6413 },
  { x: 301.249, y: 80.1392 },
  { x: 310.578, y: 86.0956 },
  { x: 329.236, y: 85.0956 },
  { x: 350.115, y: 87.7201 },
  { x: 368.773, y: 71.4753 },
  { x: 377.213, y: 63.8945 },
];

// Interpolate dense points for smooth waves
const generateDenseData = (points, steps = 20) => {
  const data = [];
  const startDup = 5; // repeat first point to avoid start-gap
  for (let s = 0; s < startDup; s++) {
    data.push({
      x: points[0].x,
      value: 124 - points[0].y,
    });
  }

  for (let i = 0; i < points.length - 1; i++) {
    const start = points[i];
    const end = points[i + 1];
    for (let j = 0; j < steps; j++) {
      const t = j / steps;
      data.push({
        x: start.x + (end.x - start.x) * t,
        value: 124 - (start.y + (end.y - start.y) * t),
      });
    }
  }
  // Include last point
  data.push({
    x: points[points.length - 1].x,
    value: 124 - points[points.length - 1].y,
  });
  return data;
};

const denseData = generateDenseData(svgPoints, 20);

export default function AssetsChart() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = chartTabs[activeIndex];

  return (
    <div className="chart_prnt">
      <div className="chart_prnt_most">
        <h3 className="text_chart">Assets Chart</h3>
        <div className="tabs_prnt_chart">
          {chartTabs.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setActiveIndex(i)}
              className={`normal_text ${
                activeIndex === i ? "active" : "normal"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}

      <div
        style={{
          width: "100%",
          height: 180,
          borderRadius: "15px",
        }}
      >
        <ResponsiveContainer>
          <AreaChart
            data={denseData}
            margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16C784" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#16C784" stopOpacity={0} />
              </linearGradient>
            </defs>

            <Area
              type="monotone"
              dataKey="value"
              stroke="#16C784"
              strokeWidth={2}
              fill="url(#waveGradient)"
              dot={false}
            />

            <Tooltip />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
