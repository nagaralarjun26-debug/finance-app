import { useContext, useCallback, useMemo } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { getMonthFromDate } from '../utils/dateHelper';

export const useBudget = () => {
  const { transactions, monthlyBudget, updateBudget } = useContext(FinanceContext);

  const currentMonthExpenses = useMemo(() => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    return transactions
      .filter((t) => t.type === 'expense' && getMonthFromDate(t.date) === currentMonth)
      .reduce((sum, t) => sum + (t.amount || 0), 0);
  }, [transactions]);

  const remainingBudget = monthlyBudget - currentMonthExpenses;
  const budgetPercentage = (currentMonthExpenses / monthlyBudget) * 100;

  const setBudget = useCallback((budget) => {
    updateBudget(budget);
  }, [updateBudget]);

  return {
    monthlyBudget,
    currentMonthExpenses,
    remainingBudget,
    budgetPercentage,
    setBudget,
  };
};
