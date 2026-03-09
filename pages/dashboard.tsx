// Page Dashboard - Page principale de gestion des étudiants
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';
import Header from '@/components/Header';
import StudentTable from '@/components/StudentTable';
import StudentForm from '@/components/StudentForm';
import StudentDetail from '@/components/StudentDetail';
import { api } from '@/lib/api-client';
import { FiPlus, FiSearch } from 'react-icons/fi';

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

export default function Dashboard() {
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [userName, setUserName] = useState('Utilisateur');

  // Vérifier l'authentification et charger les étudiants
  useEffect(() => {
    const checkAuth = async () => {
      const token = Cookies.get('token');
      if (!token) {
        router.push('/login');
        return;
      }

      // Charger les informations de l'utilisateur
      try {
        const userData = localStorage.getItem('user');
        if (userData) {
          const user = JSON.parse(userData);
          setUserName(user.name);
        }
      } catch (error) {
        console.error('Erreur:', error);
      }

      // Charger les étudiants
      await fetchStudents();
    };

    checkAuth();
  }, [router]);

  // Charger la liste des étudiants
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/students');
      setStudents(response.data.data || []);
      setFilteredStudents(response.data.data || []);
    } catch (error: any) {
      console.error('Erreur lors du chargement des étudiants:', error);
      if (error.response?.status === 401) {
        Cookies.remove('token');
        router.push('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  // Filtrer les étudiants selon la recherche
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredStudents(students);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = students.filter(
      student =>
        student.firstName.toLowerCase().includes(query) ||
        student.lastName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.studentId?.toLowerCase().includes(query)
    );
    setFilteredStudents(filtered);
  }, [searchQuery, students]);

  // Ajouter ou modifier un étudiant
  const handleFormSubmit = async (formData: any) => {
    try {
      if (editingStudent) {
        // Modifier l'étudiant
        const response = await api.put(`/api/students/${editingStudent.id}`, formData);
        
        // Mettre à jour la liste localement
        setStudents(students.map(student =>
          student.id === editingStudent.id ? response.data.data : student
        ));
      } else {
        // Ajouter un nouvel étudiant
        const response = await api.post('/api/students', formData);
        setStudents([response.data.data, ...students]);
      }

      // Fermer le formulaire
      setShowForm(false);
      setEditingStudent(null);
    } catch (error: any) {
      console.error('Erreur:', error);
      throw error;
    }
  };

  // Supprimer un étudiant
  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/api/students/${id}`);
      setStudents(students.filter(student => student.id !== id));
    } catch (error: any) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression de l\'étudiant');
    }
  };

  // Ouvrir le formulaire de modification
  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setShowForm(true);
    setSelectedStudent(null);
  };

  // Ouvrir le modal de détails
  const handleView = (student: Student) => {
    setSelectedStudent(student);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userName={userName} />

      <main className="container mx-auto px-4 py-8">
        {/* En-tête avec titre et bouton */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Gestion des Étudiants</h1>
          <button
            onClick={() => {
              setShowForm(true);
              setEditingStudent(null);
            }}
            className="flex items-center gap-2 btn-primary"
          >
            <FiPlus /> Ajouter un étudiant
          </button>
        </div>

        {/* Barre de recherche */}
        <div className="mb-8">
          <div className="relative">
            <FiSearch className="absolute left-4 top-3 text-gray-400 text-xl" />
            <input
              type="text"
              placeholder="Chercher par nom, email ou numéro d'étudiant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10 py-3"
            />
          </div>
        </div>

        {/* Formulaire d'ajout/modification */}
        {showForm && (
          <div className="mb-8">
            <StudentForm
              onSubmit={handleFormSubmit}
              initialData={editingStudent}
              onCancel={() => {
                setShowForm(false);
                setEditingStudent(null);
              }}
            />
          </div>
        )}

        {/* Tableau des étudiants */}
        <StudentTable
          students={filteredStudents}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
          isLoading={loading}
        />

        {/* Statistiques */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-blue-50 border-l-4 border-blue-600">
            <p className="text-gray-600 text-sm">Total d'étudiants</p>
            <p className="text-3xl font-bold text-blue-600">{students.length}</p>
          </div>
          <div className="card bg-green-50 border-l-4 border-green-600">
            <p className="text-gray-600 text-sm">Étudiants actifs</p>
            <p className="text-3xl font-bold text-green-600">
              {students.filter(s => s.status === 'active').length}
            </p>
          </div>
          <div className="card bg-yellow-50 border-l-4 border-yellow-600">
            <p className="text-gray-600 text-sm">Diplômés</p>
            <p className="text-3xl font-bold text-yellow-600">
              {students.filter(s => s.status === 'graduated').length}
            </p>
          </div>
        </div>
      </main>

      {/* Modal de détails */}
      {selectedStudent && (
        <StudentDetail
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
}
