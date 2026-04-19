import React from 'react';
import { useTransactions } from '../../hooks/useTransactions';
import { useCurrency } from '../../hooks/useCurrency';
import SpendingByCategory from '../../components/Charts/SpendingByCategory';
import MonthlySpendings from '../../components/Charts/MonthlySpendings';
import IncomeVsExpense from '../../components/Charts/IncomeVsExpense';
import { motion } from 'framer-motion';
import './Analytics.css';

const Analytics = () => {
  const { transactions } = useTransactions();
  const { formatCurrency } = useCurrency();

  const categoryAnalysis = React.useMemo(() => {
    const categoryMap = {};

    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        if (!categoryMap[t.category]) {
          categoryMap[t.category] = { total: 0, count: 0 };
        }
        categoryMap[t.category].total += t.amount;
        categoryMap[t.category].count += 1;
      });

    return Object.entries(categoryMap)
      .map(([name, data]) => ({
        name,
        total: data.total,
        count: data.count,
        average: data.total / data.count,
      }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  const topSpendingCategories = categoryAnalysis.slice(0, 5);

  const recurringAnalysis = React.useMemo(() => {
    const recurring = transactions
      .filter((t) => t.recurring)
      .reduce((sum, t) => sum + t.amount, 0);

    const nonRecurring = transactions
      .filter((t) => !t.recurring)
      .reduce((sum, t) => sum + t.amount, 0);

    return { recurring, nonRecurring };
  }, [transactions]);

  return (
    <div className="analytics-page">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Analytics & Insights
        </motion.h1>

        {/* Charts Section */}
        <motion.div
          className="charts-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="chart-full">
            <SpendingByCategory transactions={transactions} />
          </div>
          <div className="chart-half">
            <MonthlySpendings transactions={transactions} />
          </div>
          <div className="chart-half">
            <IncomeVsExpense transactions={transactions} />
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          className="analysis-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="section-card">
            <h2>Top Spending Categories</h2>

            {topSpendingCategories.length === 0 ? (
              <p className="empty-message">No expense data available</p>
            ) : (
              <div className="category-table">
                <div className="table-header">
                  <span>Category</span>
                  <span>Total</span>
                  <span>Transactions</span>
                  <span>Average</span>
                </div>

                {topSpendingCategories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    className="table-row"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <span className="category-name">{category.name}</span>
                    <span className="category-amount">{formatCurrency(category.total)}</span>
                    <span className="category-count">{category.count}</span>
                    <span className="category-average">{formatCurrency(category.average)}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div className="section-card">
            <h2>Recurring vs Non-Recurring</h2>

            <div className="recurring-analysis">
              <div className="recurring-item">
                <span className="recurring-label">Recurring Expenses</span>
                <span className="recurring-value">
                  {formatCurrency(recurringAnalysis.recurring)}
                </span>
                <span className="recurring-percent">
                  {(
                    (recurringAnalysis.recurring /
                      (recurringAnalysis.recurring + recurringAnalysis.nonRecurring)) *
                    100
                  ).toFixed(1)}
                  %
                </span>
              </div>

              <div className="recurring-item">
                <span className="recurring-label">One-time Expenses</span>
                <span className="recurring-value">
                  {formatCurrency(recurringAnalysis.nonRecurring)}
                </span>
                <span className="recurring-percent">
                  {(
                    (recurringAnalysis.nonRecurring /
                      (recurringAnalysis.recurring + recurringAnalysis.nonRecurring)) *
                    100
                  ).toFixed(1)}
                  %
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          className="summary-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="stat-item">
            <h3>Total Transactions</h3>
            <p className="stat-value">{transactions.length}</p>
          </div>
          <div className="stat-item">
            <h3>Average Transaction</h3>
            <p className="stat-value">
              {formatCurrency(
                transactions.length > 0
                  ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length
                  : 0
              )}
            </p>
          </div>
          <div className="stat-item">
            <h3>Data Points</h3>
            <p className="stat-value">{categoryAnalysis.length}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
