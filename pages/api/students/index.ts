// API route: GET /api/students (liste) et POST /api/students (créer)
// Endpoints pour gérer la liste des étudiants

import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken, extractToken } from '@/lib/auth';
import { validateStudentData } from '@/lib/validation';
import prisma from '@/lib/prisma';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  dateOfBirth?: Date;
  enrollmentDate: Date;
  status: string;
  studentId?: string;
  major?: string;
  gpa?: number;
}

interface ApiResponse {
  message?: string;
  error?: string;
  data?: Student | Student[];
}

/**
 * Middleware pour vérifier l'authentification
 */
const authenticate = (req: NextApiRequest): string | null => {
  const token = extractToken(req.headers.authorization);
  if (!token) return null;

  const decoded = verifyToken(token);
  return decoded?.userId || null;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  // Authentifier l'utilisateur
  const userId = authenticate(req);
  if (!userId) {
    return res.status(401).json({ error: 'Non authentifié' });
  }

  try {
    if (req.method === 'GET') {
      // Récupérer tous les étudiants de l'utilisateur
      const students = await prisma.student.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });

      return res.status(200).json({
        message: 'Étudiants récupérés avec succès',
        data: students,
      });
    } else if (req.method === 'POST') {
      // Créer un nouvel étudiant
      const data = req.body;

      // Valider les données
      const { isValid, errors } = validateStudentData(data);
      if (!isValid) {
        return res.status(400).json({ error: JSON.stringify(errors) });
      }

      // Vérifier que l'email n'existe pas déjà
      const existingStudent = await prisma.student.findUnique({
        where: { email: data.email },
      });

      if (existingStudent) {
        return res.status(400).json({ error: 'Cet email est déjà utilisé' });
      }

      // Créer l'étudiant
      const student = await prisma.student.create({
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone || null,
          address: data.address || null,
          dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
          studentId: data.studentId || null,
          major: data.major || null,
          gpa: data.gpa ? parseFloat(data.gpa) : null,
          status: data.status || 'active',
          userId,
        },
      });

      return res.status(201).json({
        message: 'Étudiant créé avec succès',
        data: student,
      });
    } else {
      return res.status(405).json({ error: 'Méthode non autorisée' });
    }
  } catch (error) {
    console.error('Erreur API des étudiants:', error);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
