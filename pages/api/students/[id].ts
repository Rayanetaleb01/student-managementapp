// API route: GET /api/students/[id], PUT /api/students/[id], DELETE /api/students/[id]
// Endpoints pour gérer un étudiant spécifique

import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken, extractToken } from '@/lib/auth';
import { validateStudentData } from '@/lib/validation';
import prisma from '@/lib/prisma';

interface ApiResponse {
  message?: string;
  error?: string;
  data?: any;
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

  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'ID d\'étudiant invalide' });
  }

  try {
    // Vérifier que l'étudiant appartient à l'utilisateur
    const student = await prisma.student.findUnique({
      where: { id },
    });

    if (!student || student.userId !== userId) {
      return res.status(404).json({ error: 'Étudiant non trouvé' });
    }

    if (req.method === 'GET') {
      // Récupérer un étudiant spécifique
      return res.status(200).json({
        message: 'Étudiant récupéré avec succès',
        data: student,
      });
    } else if (req.method === 'PUT') {
      // Mettre à jour un étudiant
      const data = req.body;

      // Valider les données (les champs optionnels peuvent être vides)
      const { isValid, errors } = validateStudentData({
        firstName: data.firstName || student.firstName,
        lastName: data.lastName || student.lastName,
        email: data.email || student.email,
        phone: data.phone || student.phone,
      });

      if (!isValid) {
        return res.status(400).json({ error: JSON.stringify(errors) });
      }

      // Vérifier l'unicité de l'email
      if (data.email && data.email !== student.email) {
        const existingStudent = await prisma.student.findUnique({
          where: { email: data.email },
        });

        if (existingStudent) {
          return res.status(400).json({ error: 'Cet email est déjà utilisé' });
        }
      }

      // Mettre à jour l'étudiant
      const updatedStudent = await prisma.student.update({
        where: { id },
        data: {
          firstName: data.firstName || student.firstName,
          lastName: data.lastName || student.lastName,
          email: data.email || student.email,
          phone: data.phone !== undefined ? data.phone : student.phone,
          address: data.address !== undefined ? data.address : student.address,
          dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : student.dateOfBirth,
          studentId: data.studentId !== undefined ? data.studentId : student.studentId,
          major: data.major !== undefined ? data.major : student.major,
          gpa: data.gpa !== undefined ? (data.gpa ? parseFloat(data.gpa) : null) : student.gpa,
          status: data.status || student.status,
        },
      });

      return res.status(200).json({
        message: 'Étudiant mis à jour avec succès',
        data: updatedStudent,
      });
    } else if (req.method === 'DELETE') {
      // Supprimer un étudiant
      await prisma.student.delete({
        where: { id },
      });

      return res.status(200).json({
        message: 'Étudiant supprimé avec succès',
      });
    } else {
      return res.status(405).json({ error: 'Méthode non autorisée' });
    }
  } catch (error) {
    console.error('Erreur API étudiant:', error);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
