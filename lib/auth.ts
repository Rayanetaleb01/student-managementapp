// Utilitaires d'authentification JWT
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'secret-key';

/**
 * Crée un token JWT pour un utilisateur
 * @param userId - ID de l'utilisateur
 * @returns Token JWT
 */
export const createToken = (userId: string): string => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};

/**
 * Vérifie et décode un token JWT
 * @param token - Token à vérifier
 * @returns Objet décodé contenant l'ID utilisateur
 */
export const verifyToken = (token: string): { userId: string } | null => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    return decoded;
  } catch (error) {
    return null;
  }
};

/**
 * Extrait le token du header Authorization
 * @param authHeader - Header Authorization
 * @returns Token ou null
 */
export const extractToken = (authHeader?: string): string | null => {
  if (!authHeader) return null;
  const parts = authHeader.split(' ');
  return parts.length === 2 && parts[0] === 'Bearer' ? parts[1] : null;
};
