import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../../hooks/useTransactions';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import { isDateInRange } from '../../utils/dateHelper';
import { motion } from 'framer-motion';
import './Transactions.css';

const Transactions = () => {
  const navigate = useNavigate();
  const { transactions, deleteTransaction } = useTransactions();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredTransactions = useMemo(() => {
    let result = transactions;

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(term) || (t.notes || '').toLowerCase().includes(term)
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter((t) => t.category === selectedCategory);
    }

    // Type filter
    if (selectedType) {
      result = result.filter((t) => t.type === selectedType);
    }

    // Date range filter
    if (startDate || endDate) {
      const start = startDate || '1900-01-01';
      const end = endDate || '2100-12-31';
      result = result.filter((t) => isDateInRange(t.date, start, end));
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'amount':
          return b.amount - a.amount;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return result;
  }, [transactions, searchTerm, selectedCategory, selectedType, startDate, endDate, sortBy]);

  const handleEdit = (transaction) => {
    navigate(`/transactions/${transaction.id}/edit`, { state: { transaction } });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="transactions-page">
      <div className="container">
        <div className="page-header">
          <h1>Transactions</h1>
          <button
            onClick={() => navigate('/transactions/new')}
            className="btn btn-primary"
          >
            + Add Transaction
          </button>
        </div>

        <SearchBar onSearch={setSearchTerm} placeholder="Search by title or notes..." />

        <Filters
          selectedCategory={selectedCategory}
          selectedType={selectedType}
          startDate={startDate}
          endDate={endDate}
          onCategoryChange={setSelectedCategory}
          onTypeChange={setSelectedType}
          onDateChange={(type, value) => {
            if (type === 'start') setStartDate(value);
            if (type === 'end') setEndDate(value);
          }}
        />

        <div className="sort-section">
          <label htmlFor="sort-select">Sort by:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="date">Newest First</option>
            <option value="amount">Highest Amount</option>
            <option value="category">Category</option>
          </select>
        </div>

        <div className="transactions-list">
          {filteredTransactions.length === 0 ? (
            <div className="empty-state">
              <h3>No transactions found</h3>
              <p>Try adjusting your filters or add a new transaction!</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {filteredTransactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <TransactionCard
                    transaction={transaction}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        <div className="transactions-summary">
          <span className="summary-item">
            Total Transactions: <strong>{filteredTransactions.length}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
