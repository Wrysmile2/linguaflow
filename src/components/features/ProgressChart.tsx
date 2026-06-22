import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import type { DailyProgress } from '../../types';

interface ProgressChartProps {
  data: DailyProgress[];
  type?: 'area' | 'bar';
  dataKey?: 'minutes' | 'wordsLearned' | 'exercisesCompleted';
  title?: string;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({
  data,
  type = 'area',
  dataKey = 'minutes',
  title,
}) => {
  const dataKeyLabels = {
    minutes: '学习时长(分钟)',
    wordsLearned: '学习单词数',
    exercisesCompleted: '完成练习数',
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      {title && (
        <h3 className="font-serif font-bold text-lg text-text mb-4">{title}</h3>
      )}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'area' ? (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a365d" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1a365d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                stroke="#718096"
                fontSize={12}
              />
              <YAxis stroke="#718096" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
                labelFormatter={formatDate}
              />
              <Area
                type="monotone"
                dataKey={dataKey}
                name={dataKeyLabels[dataKey]}
                stroke="#1a365d"
                strokeWidth={2}
                fill="url(#colorMinutes)"
              />
            </AreaChart>
          ) : (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                stroke="#718096"
                fontSize={12}
              />
              <YAxis stroke="#718096" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
                labelFormatter={formatDate}
              />
              <Bar
                dataKey={dataKey}
                name={dataKeyLabels[dataKey]}
                fill="#1a365d"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
