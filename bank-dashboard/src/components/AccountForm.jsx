import React, { useEffect, useState } from 'react';

const defaultForm = {
  accountHolderName: '',
  accountNumber: '',
  accountType: 'Savings',
  branch: '',
  balance: ''
};

const AccountForm = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        accountHolderName: initialData.accountHolderName || '',
        accountNumber: initialData.accountNumber || '',
        accountType: initialData.accountType || 'Savings',
        branch: initialData.branch || '',
        balance: initialData.balance || ''
      });
    } else {
      setForm(defaultForm);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'balance' ? value.replace(/[^\d.]/g, '') : value
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const payload = { ...form, balance: Number(form.balance) };
    onSubmit(payload);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={e => {
          e.stopPropagation();
        }}
      >
        <h2>{initialData ? 'Edit Account' : 'Add New Account'}</h2>
        <form onSubmit={handleSubmit} className="account-form">
          <label>
            Account Holder Name
            <input
              type="text"
              name="accountHolderName"
              value={form.accountHolderName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Account Number
            <input
              type="text"
              name="accountNumber"
              value={form.accountNumber}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Account Type
            <select
              name="accountType"
              value={form.accountType}
              onChange={handleChange}
            >
              <option value="Savings">Savings</option>
              <option value="Current">Current</option>
              <option value="Fixed Deposit">Fixed Deposit</option>
            </select>
          </label>
          <label>
            Branch
            <input
              type="text"
              name="branch"
              value={form.branch}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            {initialData ? 'Balance' : 'Initial Balance'}
            <input
              type="number"
              name="balance"
              value={form.balance}
              min="0"
              step="0.01"
              onChange={handleChange}
              required
            />
          </label>
          <div className="modal-actions">
            <button type="button" className="btn outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              {initialData ? 'Save Changes' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountForm;
