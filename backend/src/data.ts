import { Participant, Payment } from './types';

// Predefined participants
export const participants: Participant[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    password: 'password123',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    password: 'password456',
  },
  {
    id: 3,
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    password: 'password789',
  },
  {
    id: 4,
    name: 'Bob Brown',
    email: 'bob.brown@example.com',
    password: 'password321',
  },
];

// In-memory storage for payments
export const payments: Payment[] = [];

// In-memory storage for authentication tokens
export const tokens: Map<string, number> = new Map();
