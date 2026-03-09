// Utilitaires de validation
/**
 * Valide une adresse email
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valide un mot de passe (minimum 6 caractères)
 */
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6;
};

/**
 * Valide un numéro de téléphone simple (chiffres et caractères spéciaux)
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

/**
 * Valide un prénom ou nom (au minimum 2 caractères, lettres et espaces)
 */
export const isValidName = (name: string): boolean => {
  return name.length >= 2 && /^[a-zA-Zàâäéèêëïîôöùûüœæç\s\-']+$/i.test(name);
};

/**
 * Classe pour encapsuler les erreurs de validation
 */
export class ValidationError extends Error {
  constructor(public field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

/**
 * Valide les données d'un nouvel étudiant
 */
export const validateStudentData = (data: any) => {
  const errors: { [key: string]: string } = {};

  if (!data.firstName || !isValidName(data.firstName)) {
    errors.firstName = 'Le prénom doit contenir au moins 2 caractères';
  }

  if (!data.lastName || !isValidName(data.lastName)) {
    errors.lastName = 'Le nom doit contenir au moins 2 caractères';
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Veuillez entrer une adresse email valide';
  }

  if (data.phone && !isValidPhone(data.phone)) {
    errors.phone = 'Veuillez entrer un numéro de téléphone valide';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

/**
 * Valide les données d'inscription
 */
export const validateSignupData = (email: string, password: string, confirmPassword: string, name: string) => {
  const errors: { [key: string]: string } = {};

  if (!isValidEmail(email)) {
    errors.email = 'Veuillez entrer une adresse email valide';
  }

  if (!isValidPassword(password)) {
    errors.password = 'Le mot de passe doit contenir au minimum 6 caractères';
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas';
  }

  if (!isValidName(name)) {
    errors.name = 'Le nom doit contenir au minimum 2 caractères';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};
