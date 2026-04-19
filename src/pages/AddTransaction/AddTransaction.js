import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTransactions } from '../../hooks/useTransactions';
import { EXPENSE_CATEGORIES, TRANSACTION_TYPES } from '../../utils/constants';
import { toast } from 'react-toastify';
import './AddTransaction.css';

const schema = yup.object().shape({
  title: yup
    .string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters long'),
  amount: yup
    .number()
    .required('Amount is required')
    .positive('Amount must be positive')
    .typeError('Amount must be a number'),
  category: yup.string().required('Category is required'),
  type: yup.string().required('Type is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string().max(500, 'Notes cannot exceed 500 characters'),
  recurring: yup.boolean(),
});

const AddTransaction = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { transactions, addTransaction, updateTransaction } = useTransactions();
  const [isEditing, setIsEditing] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      amount: '',
      category: 'Food',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      notes: '',
      recurring: false,
    },
  });

  useEffect(() => {
    if (id) {
      const transaction = transactions.find((t) => t.id === id);
      if (transaction) {
        setIsEditing(true);
        reset(transaction);
      }
    }
  }, [id, transactions, reset]);

  const onSubmit = (data) => {
    try {
      if (isEditing) {
        updateTransaction(id, data);
        toast.success('Transaction updated successfully!');
      } else {
        addTransaction(data);
        toast.success('Transaction added successfully!');
      }
      navigate('/transactions');
    } catch (error) {
      toast.error('Failed to save transaction');
    }
  };

  return (
    <div className="add-transaction-page">
      <div className="container">
        <div className="form-wrapper">
          <h1>{isEditing ? 'Edit Transaction' : 'Add New Transaction'}</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="transaction-form">
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="title"
                    type="text"
                    placeholder="e.g., Grocery Shopping"
                    className={errors.title ? 'input-error' : ''}
                  />
                )}
              />
              {errors.title && <span className="error-message">{errors.title.message}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="amount">Amount *</label>
                <Controller
                  name="amount"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      step="0.01"
                      className={errors.amount ? 'input-error' : ''}
                    />
                  )}
                />
                {errors.amount && <span className="error-message">{errors.amount.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="type">Type *</label>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <select {...field} id="type" className={errors.type ? 'input-error' : ''}>
                      {TRANSACTION_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </option>
                      ))}
                    </select>
                  )}
                />
                {errors.type && <span className="error-message">{errors.type.message}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <select
                      {...field}
                      id="category"
                      className={errors.category ? 'input-error' : ''}
                    >
                      {EXPENSE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  )}
                />
                {errors.category && <span className="error-message">{errors.category.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <Controller
                  name="date"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      id="date"
                      type="date"
                      className={errors.date ? 'input-error' : ''}
                    />
                  )}
                />
                {errors.date && <span className="error-message">{errors.date.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes</label>
              <Controller
                name="notes"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    id="notes"
                    placeholder="Add any notes (optional)"
                    rows="4"
                    className={errors.notes ? 'input-error' : ''}
                  />
                )}
              />
              {errors.notes && <span className="error-message">{errors.notes.message}</span>}
            </div>

            <div className="form-group checkbox">
              <Controller
                name="recurring"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="recurring"
                    type="checkbox"
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                )}
              />
              <label htmlFor="recurring">Mark as recurring transaction</label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {isEditing ? 'Update Transaction' : 'Add Transaction'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/transactions')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTransaction;
