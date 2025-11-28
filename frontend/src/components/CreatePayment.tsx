import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { paymentAPI } from '../api';
import { CreatePaymentRequest } from '../types';
import './CreatePayment.css';

const PREDEFINED_PARTICIPANTS = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
  { id: 3, name: 'Alice Johnson' },
  { id: 4, name: 'Bob Brown' },
];

const CreatePayment: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [totalAmount, setTotalAmount] = useState('');
  const [selectedParticipants, setSelectedParticipants] = useState<number[]>([]);
  const [customShares, setCustomShares] = useState<Record<number, string>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleParticipantToggle = (participantId: number) => {
    setSelectedParticipants((prev) => {
      if (prev.includes(participantId)) {
        const newShares = { ...customShares };
        delete newShares[participantId];
        setCustomShares(newShares);
        return prev.filter((id) => id !== participantId);
      } else {
        return [...prev, participantId];
      }
    });
  };

  const handleShareChange = (participantId: number, share: string) => {
    setCustomShares((prev) => ({
      ...prev,
      [participantId]: share,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!totalAmount || parseFloat(totalAmount) <= 0) {
      setError('Please enter a valid total amount');
      return;
    }

    if (selectedParticipants.length === 0) {
      setError('Please select at least one participant');
      return;
    }

    setLoading(true);

    try {
      const participants: CreatePaymentRequest['participants'] =
        selectedParticipants.map((id) => {
          const share = customShares[id];
          return {
            participantId: id,
            share: share ? parseFloat(share) : undefined,
          };
        });

      await paymentAPI.createPayment({
        totalAmount: parseFloat(totalAmount),
        participants,
      });

      navigate('/payments');
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to create payment. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-payment-container">
      <div className="create-payment-card">
        <h2>Create New Payment</h2>
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          <div className="form-group">
            <label htmlFor="totalAmount">Total Amount ($)</label>
            <input
              type="number"
              id="totalAmount"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              required
              min="0.01"
              step="0.01"
              placeholder="100.00"
            />
          </div>

          <div className="form-group">
            <label>Select Participants</label>
            <div className="participants-list">
              {PREDEFINED_PARTICIPANTS.map((participant) => (
                <div key={participant.id} className="participant-item">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedParticipants.includes(participant.id)}
                      onChange={() => handleParticipantToggle(participant.id)}
                    />
                    <span>{participant.name}</span>
                  </label>
                  {selectedParticipants.includes(participant.id) && (
                    <input
                      type="number"
                      className="share-input"
                      placeholder="Custom share (optional)"
                      value={customShares[participant.id] || ''}
                      onChange={(e) =>
                        handleShareChange(participant.id, e.target.value)
                      }
                      min="0"
                      step="0.01"
                    />
                  )}
                </div>
              ))}
            </div>
            <p className="help-text">
              Leave share amounts empty to split equally among selected
              participants
            </p>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/payments')}
              className="cancel-button"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="submit-button"
            >
              {loading ? 'Creating...' : 'Create Payment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePayment;
