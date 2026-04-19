import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useCurrency } from '../../hooks/useCurrency';
import { formatDate } from '../../utils/dateHelper';
import { COLORS } from '../../utils/constants';
import './TransactionCard.css';

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const { formatCurrency } = useCurrency();

  return (
    <div className={`transaction-card ${transaction.type}`}>
      <div className="transaction-content">
        <div className="transaction-header">
          <div className="transaction-main">
            <h3 className="transaction-title">{transaction.title}</h3>
            <p className="transaction-notes">{transaction.notes}</p>
          </div>
          <div className="transaction-metadata">
            <span
              className="transaction-category"
              style={{ backgroundColor: COLORS[transaction.category] }}
            >
              {transaction.category}
            </span>
            {transaction.recurring && <span className="recurring-badge">Recurring</span>}
          </div>
        </div>

        <div className="transaction-footer">
          <div className="transaction-amount">
            <span className={`amount ${transaction.type}`}>
              {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
            </span>
            <span className="transaction-date">{formatDate(transaction.date)}</span>
          </div>
          <div className="transaction-actions">
            <button
              onClick={() => onEdit(transaction)}
              className="action-btn edit-btn"
              title="Edit"
            >
              <FiEdit2 />
            </button>
            <button
              onClick={() => onDelete(transaction.id)}
              className="action-btn delete-btn"
              title="Delete"
            >
              <FiTrash2 />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;
