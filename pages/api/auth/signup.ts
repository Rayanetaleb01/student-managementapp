// API route: POST /api/auth/signup
// Endpoint pour créer un nouvel utilisateur (administrateur/professeur)

import type { NextApiRequest, NextApiResponse } from 'next';
import bcryptjs from 'bcryptjs';
import { createToken } from '@/lib/auth';
import { validateSignupData } from '@/lib/validation';
import prisma from '@/lib/prisma';

interface SignupRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignupResponse {
  message?: string;
  error?: string;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SignupResponse>
) {
  // Vérifier que la méthode est POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const { name, email, password, confirmPassword } = req.body as SignupRequest;

    // Valider les données
    const { isValid, errors } = validateSignupData(email, password, confirmPassword, name);

    if (!isValid) {
      return res.status(400).json({ error: JSON.stringify(errors) });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Créer l'utilisateur
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Créer le token JWT
    const token = createToken(user.id);

    // Retourner la réponse avec le token
    return res.status(201).json({
      message: 'Utilisateur créé avec succès',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
