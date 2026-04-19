import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getMonthFromDate } from '../../utils/dateHelper';
import './Charts.css';

const MonthlySpendings = ({ transactions }) => {
  const data = useMemo(() => {
    const monthMap = {};

    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const month = getMonthFromDate(t.date);
        monthMap[month] = (monthMap[month] || 0) + t.amount;
      });

    return Object.entries(monthMap)
      .sort()
      .map(([month, amount]) => ({
        month: new Date(month + '-01').toLocaleDateString('en-IN', {
          month: 'short',
          year: '2-digit',
        }),
        amount: parseFloat(amount.toFixed(2)),
      }));
  }, [transactions]);

  if (data.length === 0) {
    return (
      <div className="chart-container">
        <h3>Monthly Spending Trend</h3>
        <p className="empty-chart">No data available</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h3>Monthly Spending Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#007bff"
            strokeWidth={2}
            dot={{ fill: '#007bff', r: 5 }}
            activeDot={{ r: 7 }}
            name="Expenses"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlySpendings;
