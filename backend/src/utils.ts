import { v4 as uuidv4 } from 'uuid';
import { participants } from './data';
import { CreatePaymentRequest, PaymentParticipant } from './types';

export function generateToken(): string {
  return uuidv4();
}

export function getParticipantByEmail(email: string) {
  return participants.find((p) => p.email === email);
}

export function getParticipantById(id: number) {
  return participants.find((p) => p.id === id);
}

export function calculateShares(
  totalAmount: number,
  participantIds: number[],
  providedShares?: Array<{ participantId: number; share?: number }>
): PaymentParticipant[] {
  const participantShares: PaymentParticipant[] = [];

  if (providedShares && providedShares.length > 0) {
    // Use provided shares if available
    let totalProvidedShares = 0;
    const providedSharesMap = new Map<number, number>();

    providedShares.forEach((ps) => {
      if (ps.share !== undefined) {
        providedSharesMap.set(ps.participantId, ps.share);
        totalProvidedShares += ps.share;
      }
    });

    // Calculate remaining amount to distribute
    const remainingAmount = totalAmount - totalProvidedShares;
    const participantsWithoutShares = participantIds.filter(
      (id) => !providedSharesMap.has(id)
    );

    // Distribute remaining amount equally
    const equalShare =
      participantsWithoutShares.length > 0
        ? remainingAmount / participantsWithoutShares.length
        : 0;

    participantIds.forEach((id) => {
      const participant = getParticipantById(id);
      if (participant) {
        const share = providedSharesMap.get(id) ?? equalShare;
        participantShares.push({
          participantId: id,
          name: participant.name,
          share: Math.round(share * 100) / 100, // Round to 2 decimal places
          paid: false,
        });
      }
    });
  } else {
    // Distribute equally among all participants
    const equalShare = totalAmount / participantIds.length;
    participantIds.forEach((id) => {
      const participant = getParticipantById(id);
      if (participant) {
        participantShares.push({
          participantId: id,
          name: participant.name,
          share: Math.round(equalShare * 100) / 100, // Round to 2 decimal places
          paid: false,
        });
      }
    });
  }

  return participantShares;
}
