import React, { useEffect, useState } from "react";
import AccountCard from "../components/AccountCard.jsx";
import AccountForm from "../components/AccountForm.jsx";
import {
  getAccounts,
  createAccount,
  updateAccount,
  deleteAccount,
  depositToAccount,
  withdrawFromAccount
} from "../services/api.js";

const Dashboard = () => {

  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [message, setMessage] = useState("");

  // LOAD ACCOUNTS
  const loadAccounts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAccounts();

      setAccounts(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error(err);
      setError("Failed to load accounts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  // ADD ACCOUNT BUTTON
  const handleAddAccountClick = () => {
    setEditingAccount(null);
    setFormOpen(true);
  };

  // FORM SUBMIT
  const handleFormSubmit = async payload => {
    try {
      setError("");
      setMessage("");

      if (editingAccount) {
        await updateAccount(editingAccount.accountNumber, payload);
        setMessage("Account updated successfully.");
      } else {
        await createAccount(payload);
        setMessage("Account created successfully.");
      }

      setFormOpen(false);
      setEditingAccount(null);

      await loadAccounts();

    } catch (err) {
      console.error(err);
      setError("Failed to save account.");
    }
  };

  // EDIT
  const handleEditAccount = account => {
    setEditingAccount(account);
    setFormOpen(true);
  };

  // DELETE
  const handleDeleteAccount = async account => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this account?"
    );

    if (!confirmed) return;

    try {

      setError("");
      setMessage("");

      await deleteAccount(account.accountNumber);

      setMessage("Account deleted successfully.");

      await loadAccounts();

    } catch (err) {

      console.error(err);

      setError("Failed to delete account.");

    }
  };

  // PROMPT AMOUNT
  const promptAmount = action => {

    const value = window.prompt(`Enter amount to ${action}:`);

    if (value === null) return null;

    const amount = parseFloat(value);

    if (Number.isNaN(amount) || amount <= 0) {

      alert("Please enter a valid positive amount.");

      return null;
    }

    return amount;
  };

  // DEPOSIT
  const handleDeposit = async account => {

    const amount = promptAmount("deposit");

    if (amount == null) return;

    try {

      setError("");
      setMessage("");

      await depositToAccount(account.accountNumber, amount);

      setMessage("Deposit successful.");

      await loadAccounts();

    } catch (err) {

      console.error(err);

      setError("Failed to deposit money.");

    }
  };

  // WITHDRAW
  const handleWithdraw = async account => {

    const amount = promptAmount("withdraw");

    if (amount == null) return;

    try {

      setError("");
      setMessage("");

      await withdrawFromAccount(account.accountNumber, amount);

      setMessage("Withdrawal successful.");

      await loadAccounts();

    } catch (err) {

      console.error(err);

      if (err.response && err.response.status === 400) {

        setError("Insufficient Balance");

      } else {

        setError("Failed to withdraw money.");

      }

    }
  };

  return (

    <div className="dashboard">

      <div className="dashboard-header">

        <div>
          <h1>Accounts</h1>
          <p>Manage customer bank accounts and transactions.</p>
        </div>

        <button
          className="btn primary"
          onClick={handleAddAccountClick}
        >
          + Add Account
        </button>

      </div>

      {loading && <div className="info-banner">Loading accounts...</div>}

      {error && <div className="info-banner error">{error}</div>}

      {message && <div className="info-banner success">{message}</div>}

      <div className="accounts-grid">

        {accounts.length === 0 && !loading && (
          <p className="empty-state">
            No accounts found. Add a new account.
          </p>
        )}

        {accounts.map(account => (

          <AccountCard
            key={account.accountNumber}
            account={account}
            onEdit={handleEditAccount}
            onDelete={handleDeleteAccount}
            onDeposit={handleDeposit}
            onWithdraw={handleWithdraw}
          />

        ))}

      </div>

      <AccountForm
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingAccount(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingAccount}
      />

    </div>
  );
};

export default Dashboard;