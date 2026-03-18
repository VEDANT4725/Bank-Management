import React from 'react';

const AccountCard = ({ account, onEdit, onDelete, onDeposit, onWithdraw }) => {
  return (
    <div className="account-card">
      <div className="account-card-header">
        <h3>{account.accountHolderName}</h3>
        <span className="account-type">{account.accountType}</span>
      </div>
      <div className="account-card-body">
        <p>
          <strong>Account Holder :</strong> {account.accountHolderName}
        </p>
        <p>
          <strong>Account No :</strong> {account.accountNumber}
        </p>
        <p>
          <strong>Type :</strong> {account.accountType}
        </p>
        <p>
          <strong>Branch :</strong> {account.branch}
        </p>
        <p>
          <strong>Balance :</strong> ₹{account.balance}
        </p>
      </div>
      <div className="account-card-actions">
        <div className="row">
          <button className="btn primary" onClick={() => onDeposit(account)}>
            Deposit
          </button>
          <button className="btn secondary" onClick={() => onWithdraw(account)}>
            Withdraw
          </button>
        </div>
        <div className="row">
          <button className="btn outline" onClick={() => onEdit(account)}>
            Edit
          </button>
          <button className="btn danger" onClick={() => onDelete(account)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
