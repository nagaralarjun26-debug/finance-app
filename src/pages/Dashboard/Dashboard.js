import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTransactions } from '../../hooks/useTransactions';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import SpendingByCategory from '../../components/Charts/SpendingByCategory';
import MonthlySpendings from '../../components/Charts/MonthlySpendings';
import IncomeVsExpense from '../../components/Charts/IncomeVsExpense';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import { getMonthFromDate } from '../../utils/dateHelper';
import { motion } from 'framer-motion';
import './Dashboard.css';

const Dashboard = () => {
  const { transactions, deleteTransaction } = useTransactions();
  const { monthlyBudget, currentMonthExpenses, remainingBudget, budgetPercentage } = useBudget();
  const { formatCurrency } = useCurrency();

  const metrics = useMemo(() => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const currentMonthIncome = transactions
      .filter((t) => t.type === 'income' && getMonthFromDate(t.date) === currentMonth)
      .reduce((sum, t) => sum + t.amount, 0);

    // Compute top category inline (no nested hook calls)
    const categoryMap = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      });
    const topCategoryEntry = Object.entries(categoryMap).sort(([, a], [, b]) => b - a)[0] || ['N/A', 0];

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      currentMonthIncome,
      topCategory: topCategoryEntry[0],
      topCategoryAmount: topCategoryEntry[1],
    };
  }, [transactions]);

  const recentTransactions = useMemo(
    () =>
      transactions
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5),
    [transactions]
  );

  const handleEdit = (transaction) => {
    // Navigate to edit page
    window.location.href = `/transactions/${transaction.id}/edit`;
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Dashboard
        </motion.h1>

        {/* Key Metrics */}
        <motion.div
          className="metrics-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="metric-card">
            <h3>Total Income</h3>
            <p className="metric-value income">{formatCurrency(metrics.totalIncome)}</p>
          </div>
          <div className="metric-card">
            <h3>Total Expenses</h3>
            <p className="metric-value expense">{formatCurrency(metrics.totalExpense)}</p>
          </div>
          <div className="metric-card">
            <h3>Net Balance</h3>
            <p className={`metric-value ${metrics.netBalance >= 0 ? 'positive' : 'negative'}`}>
              {formatCurrency(metrics.netBalance)}
            </p>
          </div>
          <div className="metric-card">
            <h3>Top Category</h3>
            <p className="metric-value">{metrics.topCategory}</p>
            <span className="metric-subtext">{formatCurrency(metrics.topCategoryAmount)}</span>
          </div>
        </motion.div>

        {/* Budget Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <BudgetCard
            monthlyBudget={monthlyBudget}
            currentMonthExpenses={currentMonthExpenses}
            remainingBudget={remainingBudget}
            budgetPercentage={budgetPercentage}
          />
        </motion.div>

        {/* Charts */}
        <motion.div
          className="charts-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="charts-row">
            <div className="chart-wrapper">
              <SpendingByCategory transactions={transactions} />
            </div>
            <div className="chart-wrapper">
              <MonthlySpendings transactions={transactions} />
            </div>
          </div>
          <IncomeVsExpense transactions={transactions} />
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          className="recent-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="recent-header">
            <h2>Recent Transactions</h2>
            <Link to="/transactions" className="view-all-link">
              View All →
            </Link>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="empty-state">
              <p>No transactions yet. Start by adding your first transaction!</p>
              <Link to="/transactions/new" className="btn btn-primary">
                Add Transaction
              </Link>
            </div>
          ) : (
            <div className="recent-list">
              {recentTransactions.map((transaction) => (
                <TransactionCard
                  key={transaction.id}
                  transaction={transaction}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
