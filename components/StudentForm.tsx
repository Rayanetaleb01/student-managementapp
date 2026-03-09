// Composant StudentForm - Formulaire pour ajouter/éditer un étudiant
import React, { useState } from 'react';
import { validateStudentData } from '@/lib/validation';

interface StudentFormProps {
  onSubmit: (data: any) => Promise<void>;
  initialData?: any;
  isLoading?: boolean;
  onCancel?: () => void;
}

export default function StudentForm({
  onSubmit,
  initialData,
  isLoading = false,
  onCancel,
}: StudentFormProps) {
  const [formData, setFormData] = useState({
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    address: initialData?.address || '',
    dateOfBirth: initialData?.dateOfBirth ? new Date(initialData.dateOfBirth).toISOString().split('T')[0] : '',
    studentId: initialData?.studentId || '',
    major: initialData?.major || '',
    gpa: initialData?.gpa || '',
    status: initialData?.status || 'active',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Effacer l'erreur pour ce champ
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setErrors({});

    // Valider les données
    const { isValid, errors: validationErrors } = validateStudentData(formData);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error: any) {
      setSubmitError(error.response?.data?.error || 'Erreur lors de la sauvegarde');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">
        {initialData ? 'Modifier l\'étudiant' : 'Ajouter un nouvel étudiant'}
      </h2>

      {submitError && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
          {submitError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Prénom */}
        <div>
          <label htmlFor="firstName" className="label">
            Prénom *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="input-field"
            placeholder="Jean"
            required
          />
          {errors.firstName && <p className="error-text">{errors.firstName}</p>}
        </div>

        {/* Nom */}
        <div>
          <label htmlFor="lastName" className="label">
            Nom *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="input-field"
            placeholder="Dupont"
            required
          />
          {errors.lastName && <p className="error-text">{errors.lastName}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="label">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
            placeholder="jean@example.com"
            required
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        {/* Téléphone */}
        <div>
          <label htmlFor="phone" className="label">
            Téléphone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="input-field"
            placeholder="+33 1 23 45 67 89"
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        {/* Adresse */}
        <div className="md:col-span-2">
          <label htmlFor="address" className="label">
            Adresse
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="input-field"
            placeholder="123 Rue de la Paix, Paris"
          />
        </div>

        {/* Date de naissance */}
        <div>
          <label htmlFor="dateOfBirth" className="label">
            Date de naissance
          </label>
          <input
            type="date"
            id="dateOfBirth"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        {/* Numéro d'étudiant */}
        <div>
          <label htmlFor="studentId" className="label">
            Numéro d'étudiant
          </label>
          <input
            type="text"
            id="studentId"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            className="input-field"
            placeholder="STU20240001"
          />
        </div>

        {/* Spécialité */}
        <div>
          <label htmlFor="major" className="label">
            Spécialité
          </label>
          <input
            type="text"
            id="major"
            name="major"
            value={formData.major}
            onChange={handleChange}
            className="input-field"
            placeholder="Informatique"
          />
        </div>

        {/* Moyenne générale */}
        <div>
          <label htmlFor="gpa" className="label">
            Moyenne générale (GPA)
          </label>
          <input
            type="number"
            id="gpa"
            name="gpa"
            value={formData.gpa}
            onChange={handleChange}
            className="input-field"
            step="0.01"
            min="0"
            max="4"
            placeholder="3.75"
          />
        </div>

        {/* Statut */}
        <div>
          <label htmlFor="status" className="label">
            Statut
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="input-field"
          >
            <option value="active">Actif</option>
            <option value="inactive">Inactif</option>
            <option value="graduated">Diplômé</option>
          </select>
        </div>
      </div>

      {/* Boutons */}
      <div className="flex gap-4 mt-8">
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'En cours...' : 'Enregistrer'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
