import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { paymentAPI } from '../api';
import { Payment } from '../types';
import './PaymentDetails.css';

const PaymentDetails: React.FC = () => {
  const { paymentId } = useParams<{ paymentId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [payment, setPayment] = useState<Payment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (paymentId) {
      loadPayment();
    }
  }, [paymentId]);

  const loadPayment = async () => {
    if (!paymentId) return;

    try {
      setLoading(true);
      const data = await paymentAPI.getPayment(paymentId);
      setPayment(data);
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to load payment. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async () => {
    if (!paymentId) return;

    try {
      setPaying(true);
      const updatedPayment = await paymentAPI.payShare(paymentId);
      setPayment(updatedPayment);
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to mark payment as paid. Please try again.'
      );
    } finally {
      setPaying(false);
    }
  };

  const getMyShare = () => {
    if (!user || !payment) return null;
    return payment.participants.find((p) => p.participantId === user.id);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="payment-details-container">
        <div className="loading">Loading payment details...</div>
      </div>
    );
  }

  if (!payment) {
    return (
      <div className="payment-details-container">
        <div className="error-message">Payment not found</div>
        <button onClick={() => navigate('/payments')} className="back-button">
          Back to Payments
        </button>
      </div>
    );
  }

  const myShare = getMyShare();
  const isPaid = myShare?.paid || false;
  const totalPaid = payment.participants.filter((p) => p.paid).length;
  const totalParticipants = payment.participants.length;
  const allPaid = totalPaid === totalParticipants;

  return (
    <div className="payment-details-container">
      <button onClick={() => navigate('/payments')} className="back-button">
        ← Back to Payments
      </button>

      {error && <div className="error-message">{error}</div>}

      <div className="payment-details-card">
        <div className="payment-header">
          <div>
            <h1>Payment Details</h1>
            <p className="payment-date">{formatDate(payment.time)}</p>
          </div>
          <div className={`status-badge ${allPaid ? 'all-paid' : isPaid ? 'paid' : 'pending'}`}>
            {allPaid ? 'All Paid' : isPaid ? 'You Paid' : 'Pending'}
          </div>
        </div>

        <div className="payment-summary">
          <div className="summary-item">
            <span className="summary-label">Total Amount</span>
            <span className="summary-value">${payment.totalAmount.toFixed(2)}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Your Share</span>
            <span className="summary-value">
              ${myShare?.share.toFixed(2) || '0.00'}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Progress</span>
            <span className="summary-value">
              {totalPaid} of {totalParticipants} paid
            </span>
          </div>
        </div>

        <div className="participants-section">
          <h2>Participants</h2>
          <div className="participants-list">
            {payment.participants.map((participant) => (
              <div
                key={participant.participantId}
                className={`participant-item ${participant.paid ? 'paid' : ''} ${
                  participant.participantId === user?.id ? 'current-user' : ''
                }`}
              >
                <div className="participant-info">
                  <span className="participant-name">
                    {participant.name}
                    {participant.participantId === user?.id && ' (You)'}
                  </span>
                  <span className="participant-share">
                    ${participant.share.toFixed(2)}
                  </span>
                </div>
                <div className="participant-status">
                  {participant.paid ? (
                    <div className="paid-status">
                      <span className="paid-icon">✓</span>
                      <span>
                        Paid on{' '}
                        {participant.paidDate
                          ? formatDate(participant.paidDate)
                          : 'N/A'}
                      </span>
                    </div>
                  ) : (
                    <span className="pending-status">Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {!isPaid && (
          <div className="pay-section">
            <button
              onClick={handlePay}
              disabled={paying}
              className="pay-button"
            >
              {paying ? 'Processing...' : `Pay Your Share ($${myShare?.share.toFixed(2) || '0.00'})`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentDetails;
