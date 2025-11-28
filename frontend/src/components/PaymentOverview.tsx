import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { paymentAPI } from '../api';
import { Payment } from '../types';
import './PaymentOverview.css';

const PaymentOverview: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await paymentAPI.getPayments(user.id);
      setPayments(data);
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to load payments. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const getMyShare = (payment: Payment) => {
    if (!user) return null;
    return payment.participants.find((p) => p.participantId === user.id);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="payment-overview-container">
        <div className="loading">Loading payments...</div>
      </div>
    );
  }

  return (
    <div className="payment-overview-container">
      <div className="header">
        <div>
          <h1>Payment Splitter</h1>
          <p className="welcome-text">Welcome, {user?.name}!</p>
        </div>
        <div className="header-actions">
          <button
            onClick={() => navigate('/payments/create')}
            className="create-button"
          >
            + Create Payment
          </button>
          <button onClick={logout} className="logout-button">
            Logout
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="payments-section">
        <h2>Your Payments</h2>
        {payments.length === 0 ? (
          <div className="empty-state">
            <p>No payments found. Create your first payment!</p>
            <button
              onClick={() => navigate('/payments/create')}
              className="create-button"
            >
              Create Payment
            </button>
          </div>
        ) : (
          <div className="payments-list">
            {payments.map((payment) => {
              const myShare = getMyShare(payment);
              const isPaid = myShare?.paid || false;
              const totalPaid = payment.participants.filter((p) => p.paid).length;
              const totalParticipants = payment.participants.length;

              return (
                <div
                  key={payment.id}
                  className="payment-card"
                  onClick={() => navigate(`/payments/${payment.id}`)}
                >
                  <div className="payment-header">
                    <div>
                      <h3>Payment #{payment.id.slice(0, 8)}</h3>
                      <p className="payment-date">{formatDate(payment.time)}</p>
                    </div>
                    <div className={`status-badge ${isPaid ? 'paid' : 'pending'}`}>
                      {isPaid ? 'Paid' : 'Pending'}
                    </div>
                  </div>
                  <div className="payment-details">
                    <div className="detail-item">
                      <span className="label">Total Amount:</span>
                      <span className="value">${payment.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Your Share:</span>
                      <span className="value">
                        ${myShare?.share.toFixed(2) || '0.00'}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Progress:</span>
                      <span className="value">
                        {totalPaid}/{totalParticipants} paid
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentOverview;
