// Composant StudentTable - Tableau pour afficher la liste des étudiants
import React from 'react';
import { FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  studentId?: string;
  major?: string;
  status: string;
  enrollmentDate: string;
}

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
  onView: (student: Student) => void;
  isLoading?: boolean;
}

export default function StudentTable({
  students,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: StudentTableProps) {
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

  if (isLoading) {
    return <div className="text-center py-8">Chargement...</div>;
  }

  if (students.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-600">Aucun étudiant trouvé</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto card">
      <table className="w-full">
        <thead>
          <tr>
            <th>Nom Complet</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Spécialité</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td className="font-medium">
                {student.firstName} {student.lastName}
              </td>
              <td className="text-sm text-gray-600">{student.email}</td>
              <td className="text-sm">{student.phone || '-'}</td>
              <td className="text-sm">{student.major || '-'}</td>
              <td>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(student.status)}`}>
                  {getStatusLabel(student.status)}
                </span>
              </td>
              <td>
                <div className="flex gap-2">
                  <button
                    onClick={() => onView(student)}
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-md transition-colors"
                    title="Voir les détails"
                  >
                    <FiEye />
                  </button>
                  <button
                    onClick={() => onEdit(student)}
                    className="p-2 text-yellow-600 hover:bg-yellow-100 rounded-md transition-colors"
                    title="Modifier"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Êtes-vous sûr de vouloir supprimer cet étudiant?')) {
                        onDelete(student.id);
                      }
                    }}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-md transition-colors"
                    title="Supprimer"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
