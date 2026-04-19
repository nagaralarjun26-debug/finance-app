import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getMonthFromDate } from '../../utils/dateHelper';
import './Charts.css';

const IncomeVsExpense = ({ transactions }) => {
  const data = useMemo(() => {
    const monthMap = {};

    transactions.forEach((t) => {
      const month = getMonthFromDate(t.date);
      if (!monthMap[month]) {
        monthMap[month] = { income: 0, expense: 0 };
      }
      monthMap[month][t.type] += t.amount;
    });

    return Object.entries(monthMap)
      .sort()
      .map(([month, values]) => ({
        month: new Date(month + '-01').toLocaleDateString('en-IN', {
          month: 'short',
          year: '2-digit',
        }),
        income: parseFloat(values.income.toFixed(2)),
        expense: parseFloat(values.expense.toFixed(2)),
      }));
  }, [transactions]);

  if (data.length === 0) {
    return (
      <div className="chart-container">
        <h3>Income vs Expense</h3>
        <p className="empty-chart">No data available</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h3>Income vs Expense</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
          <Legend />
          <Bar dataKey="income" fill="#28a745" name="Income" />
          <Bar dataKey="expense" fill="#dc3545" name="Expense" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default IncomeVsExpense;
