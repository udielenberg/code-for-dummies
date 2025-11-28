export interface Participant {
  id: number;
  name: string;
  email: string;
  password: string;
}

export interface PaymentParticipant {
  participantId: number;
  name: string;
  share: number;
  paidDate?: string;
  paid: boolean;
}

export interface Payment {
  id: string;
  totalAmount: number;
  time: string;
  participants: PaymentParticipant[];
}

export interface CreatePaymentRequest {
  totalAmount: number;
  participants: Array<{
    participantId: number;
    share?: number;
  }>;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  participant: {
    id: number;
    name: string;
    email: string;
  };
}
