import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { payments } from '../data';
import { calculateShares, getParticipantById } from '../utils';
import { AuthenticatedRequest } from '../middleware';
import { CreatePaymentRequest, Payment } from '../types';

const router = Router();

// Create a new payment
router.post('/', (req: AuthenticatedRequest, res: Response) => {
  const { totalAmount, participants: participantData }: CreatePaymentRequest =
    req.body;

  if (!totalAmount || totalAmount <= 0) {
    return res
      .status(400)
      .json({ error: 'Total amount must be a positive number' });
  }

  if (!participantData || participantData.length === 0) {
    return res.status(400).json({ error: 'At least one participant is required' });
  }

  const participantIds = participantData.map((p) => p.participantId);

  // Validate all participant IDs exist
  for (const id of participantIds) {
    if (!getParticipantById(id)) {
      return res
        .status(400)
        .json({ error: `Participant with ID ${id} not found` });
    }
  }

  const calculatedParticipants = calculateShares(
    totalAmount,
    participantIds,
    participantData
  );

  const payment: Payment = {
    id: uuidv4(),
    totalAmount,
    time: new Date().toISOString(),
    participants: calculatedParticipants,
  };

  payments.push(payment);

  res.status(201).json(payment);
});

// Get all payments for a participant
router.get('/', (req: AuthenticatedRequest, res: Response) => {
  const participantId = req.query.participantId
    ? parseInt(req.query.participantId as string, 10)
    : req.participantId;

  if (!participantId) {
    return res.status(400).json({ error: 'Participant ID is required' });
  }

  const userPayments = payments.filter((payment) =>
    payment.participants.some((p) => p.participantId === participantId)
  );

  res.json(userPayments);
});

// Get a specific payment by ID
router.get('/:paymentId', (req: AuthenticatedRequest, res: Response) => {
  const { paymentId } = req.params;

  const payment = payments.find((p) => p.id === paymentId);

  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }

  res.json(payment);
});

// Mark a participant's share as paid
router.put('/:paymentId/pay', (req: AuthenticatedRequest, res: Response) => {
  const { paymentId } = req.params;
  const participantId = req.participantId;

  if (!participantId) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const payment = payments.find((p) => p.id === paymentId);

  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }

  const participant = payment.participants.find(
    (p) => p.participantId === participantId
  );

  if (!participant) {
    return res
      .status(403)
      .json({ error: 'You are not a participant in this payment' });
  }

  if (participant.paid) {
    return res
      .status(400)
      .json({ error: 'This payment has already been marked as paid' });
  }

  participant.paid = true;
  participant.paidDate = new Date().toISOString();

  res.json(payment);
});

export default router;
