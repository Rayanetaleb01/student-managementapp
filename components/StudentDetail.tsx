// Composant StudentDetail - Affiche les détails complets d'un étudiant
import React from 'react';
import { FiX } from 'react-icons/fi';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  dateOfBirth?: string;
  enrollmentDate: string;
  status: string;
  studentId?: string;
  major?: string;
  gpa?: number;
}

interface StudentDetailProps {
  student: Student;
  onClose: () => void;
}

export default function StudentDetail({ student, onClose }: StudentDetailProps) {
  const formatDate = (date: string) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800';
      case 'graduated':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Actif';
      case 'inactive':
        return 'Inactif';
      case 'graduated':
        return 'Diplômé';
      default:
        return status;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* En-tête */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-2xl font-bold">Détails de l'étudiant</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            <FiX />
          </button>
        </div>

        {/* Contenu */}
        <div className="p-6 space-y-6">
          {/* Informations personnelles */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-600">Informations Personnelles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600">Prénom</p>
                <p className="font-semibold">{student.firstName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Nom</p>
                <p className="font-semibold">{student.lastName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-blue-600">{student.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Téléphone</p>
                <p className="font-semibold">{student.phone || '-'}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-600">Adresse</p>
                <p className="font-semibold">{student.address || '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date de naissance</p>
                <p className="font-semibold">
                  {student.dateOfBirth ? formatDate(student.dateOfBirth) : '-'}
                </p>
              </div>
            </div>
          </div>

          {/* Informations académiques */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Informations Académiques</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600">Numéro d'étudiant</p>
                <p className="font-semibold">{student.studentId || '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Spécialité</p>
                <p className="font-semibold">{student.major || '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Moyenne générale (GPA)</p>
                <p className="font-semibold">{student.gpa ? student.gpa.toFixed(2) : '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date d'inscription</p>
                <p className="font-semibold">{formatDate(student.enrollmentDate)}</p>
              </div>
            </div>
          </div>

          {/* Statut */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Statut</h3>
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getStatusBadgeColor(student.status)}`}>
              {getStatusLabel(student.status)}
            </span>
          </div>
        </div>

        {/* Bouton de fermeture */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="btn-primary"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
