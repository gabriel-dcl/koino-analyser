'use client';

import { Radar, RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface RadarChartProps {
  data: {
    python: number;
    sql: number;
    cloud: number;
    dataEngineering: number;
    communication: number;
    problemSolving: number;
  };
}

export function RadarChart({ data }: RadarChartProps) {
  const chartData = [
    { subject: 'Python', value: data.python, fullMark: 10 },
    { subject: 'SQL', value: data.sql, fullMark: 10 },
    { subject: 'Cloud', value: data.cloud, fullMark: 10 },
    { subject: 'Data Eng.', value: data.dataEngineering, fullMark: 10 },
    { subject: 'Communication', value: data.communication, fullMark: 10 },
    { subject: 'Problem Solving', value: data.problemSolving, fullMark: 10 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <RechartsRadar cx="50%" cy="50%" outerRadius="80%" data={chartData}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#6b7280' }} />
        <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fontSize: 10, fill: '#9ca3af' }} />
        <Radar
          name="Skills"
          dataKey="value"
          stroke="#6366f1"
          fill="#6366f1"
          fillOpacity={0.3}
          strokeWidth={2}
        />
      </RechartsRadar>
    </ResponsiveContainer>
  );
}
