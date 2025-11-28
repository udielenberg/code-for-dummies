import { Router, Request, Response } from 'express';
import { getParticipantByEmail, generateToken, tokens } from '../utils';
import { LoginRequest, LoginResponse } from '../types';

const router = Router();

router.post('/login', (req: Request, res: Response) => {
  const { email, password }: LoginRequest = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ error: 'Email and password are required' });
  }

  const participant = getParticipantByEmail(email);

  if (!participant || participant.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken();
  tokens.set(token, participant.id);

  const response: LoginResponse = {
    token,
    participant: {
      id: participant.id,
      name: participant.name,
      email: participant.email,
    },
  };

  res.json(response);
});

export default router;
