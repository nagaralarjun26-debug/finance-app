import React from 'react';
import { useCurrency } from '../../hooks/useCurrency';
import './BudgetCard.css';

const BudgetCard = ({
  monthlyBudget,
  currentMonthExpenses,
  remainingBudget,
  budgetPercentage,
}) => {
  const { formatCurrency } = useCurrency();

  const getStatusClass = () => {
    if (budgetPercentage > 100) return 'exceeded';
    if (budgetPercentage > 80) return 'warning';
    return 'safe';
  };

  return (
    <div className={`budget-card ${getStatusClass()}`}>
      <div className="budget-header">
        <h2 className="budget-title">Monthly Budget</h2>
        <span className="budget-amount">{formatCurrency(monthlyBudget)}</span>
      </div>

      <div className="budget-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
          />
        </div>
        <span className="progress-percentage">{budgetPercentage.toFixed(1)}%</span>
      </div>

      <div className="budget-stats">
        <div className="stat">
          <span className="stat-label">Spent</span>
          <span className="stat-amount spent">{formatCurrency(currentMonthExpenses)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Remaining</span>
          <span className={`stat-amount ${remainingBudget >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(remainingBudget)}
          </span>
        </div>
      </div>

      {budgetPercentage > 100 && (
        <div className="budget-alert">
          ⚠️ You've exceeded your budget by {formatCurrency(Math.abs(remainingBudget))}
        </div>
      )}
    </div>
  );
};

export default BudgetCard;
