import { Request, Response, NextFunction } from 'express';
import { tokens, getParticipantById } from './data';

export interface AuthenticatedRequest extends Request {
  participantId?: number;
}

export function authenticateToken(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Authentication token required' });
  }

  const participantId = tokens.get(token);
  if (!participantId) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }

  const participant = getParticipantById(participantId);
  if (!participant) {
    return res.status(403).json({ error: 'Participant not found' });
  }

  req.participantId = participantId;
  next();
}
