import React, { createContext, useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const saved = localStorage.getItem('monthlyBudget');
    return saved ? JSON.parse(saved) : 50000;
  });

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save budget to localStorage
  useEffect(() => {
    localStorage.setItem('monthlyBudget', JSON.stringify(monthlyBudget));
  }, [monthlyBudget]);

  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      ...transaction,
      id: uuidv4(),
      date: transaction.date || new Date().toISOString().split('T')[0],
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    return newTransaction;
  }, []);

  const updateTransaction = useCallback((id, updatedTransaction) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTransaction } : t))
    );
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateBudget = useCallback((newBudget) => {
    setMonthlyBudget(newBudget);
  }, []);

  const value = {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    monthlyBudget,
    updateBudget,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};
