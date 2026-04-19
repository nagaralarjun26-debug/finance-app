import React, { useState } from 'react';
import { useContext } from 'react';
import { FinanceContext } from '../../context/FinanceContext';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import './Budget.css';

const Budget = () => {
  const { monthlyBudget, updateBudget } = useContext(FinanceContext);
  const { currentMonthExpenses, remainingBudget, budgetPercentage } = useBudget();
  const { formatCurrency } = useCurrency();
  const [newBudget, setNewBudget] = useState(monthlyBudget);
  const [isEditing, setIsEditing] = useState(false);

  const handleBudgetChange = (e) => {
    const value = parseFloat(e.target.value) || 0;
    setNewBudget(value);
  };

  const handleSaveBudget = () => {
    if (newBudget <= 0) {
      toast.error('Budget must be a positive number');
      return;
    }

    updateBudget(newBudget);
    toast.success('Budget updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setNewBudget(monthlyBudget);
    setIsEditing(false);
  };

  const categoryBreakdown = React.useMemo(() => {
    // This would need the full transactions context
    return [];
  }, []);

  return (
    <div className="budget-page">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Budget Management
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <BudgetCard
            monthlyBudget={monthlyBudget}
            currentMonthExpenses={currentMonthExpenses}
            remainingBudget={remainingBudget}
            budgetPercentage={budgetPercentage}
          />
        </motion.div>

        <motion.div
          className="budget-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="budget-form-card">
            <h2>Edit Monthly Budget</h2>

            {!isEditing ? (
              <div className="budget-display">
                <div className="budget-item">
                  <span className="budget-label">Current Budget:</span>
                  <span className="budget-value">{formatCurrency(monthlyBudget)}</span>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn btn-primary"
                >
                  Edit Budget
                </button>
              </div>
            ) : (
              <div className="budget-edit-form">
                <div className="form-group">
                  <label htmlFor="budget-input">Monthly Budget Amount</label>
                  <div className="input-group">
                    <span className="currency-symbol">₹</span>
                    <input
                      id="budget-input"
                      type="number"
                      value={newBudget}
                      onChange={handleBudgetChange}
                      placeholder="Enter budget amount"
                      step="1000"
                      min="0"
                      className="budget-input"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button onClick={handleSaveBudget} className="btn btn-primary">
                    Save Budget
                  </button>
                  <button onClick={handleCancel} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Budget Summary */}
          <div className="budget-summary-card">
            <h2>This Month Summary</h2>

            <div className="summary-grid">
              <div className="summary-item">
                <span className="summary-label">Budget Set</span>
                <span className="summary-value">{formatCurrency(monthlyBudget)}</span>
              </div>

              <div className="summary-item">
                <span className="summary-label">Already Spent</span>
                <span className="summary-value expense">
                  {formatCurrency(currentMonthExpenses)}
                </span>
              </div>

              <div className="summary-item">
                <span className="summary-label">Remaining</span>
                <span className={`summary-value ${remainingBudget >= 0 ? 'positive' : 'negative'}`}>
                  {formatCurrency(remainingBudget)}
                </span>
              </div>

              <div className="summary-item">
                <span className="summary-label">Budget Used</span>
                <span className="summary-value">{budgetPercentage.toFixed(1)}%</span>
              </div>
            </div>

            <div className="budget-tips">
              <h3>💡 Budget Tips</h3>
              <ul>
                <li>Review your spending regularly to stay within budget</li>
                <li>Categorize transactions to track spending patterns</li>
                <li>Set realistic budgets based on your income</li>
                <li>Plan ahead for large expenses</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Budget;
