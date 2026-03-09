// Page de connexion
import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { api } from '@/lib/api-client';
import { isValidEmail } from '@/lib/validation';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Charger les identifiants de démonstration
  const fillDemoCredentials = () => {
    setEmail('rayane@esisa.ma');
    setPassword('rayane123');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Valider l'email
      if (!email || !isValidEmail(email)) {
        throw new Error('Veuillez entrer une adresse email valide');
      }

      if (!password || password.length < 6) {
        throw new Error('Veuillez entrer un mot de passe');
      }

      // Appel API
      const response = await api.post('/api/auth/login', { email, password });

      // Vérifier la réponse
      if (response.status === 200 && response.data.token) {
        // Sauvegarder le token dans les cookies
        Cookies.set('token', response.data.token, { expires: 7 });

        // Sauvegarder les informations utilisateur dans localStorage
        localStorage.setItem('user', JSON.stringify(response.data.user));

        // Rediriger vers le dashboard
        router.push('/dashboard');
      }
    } catch (err: any) {
      console.error('Erreur de connexion:', err);
      // Afficher l'erreur
      try {
        const errorData = JSON.parse(err.response?.data?.error || '{}');
        setError(
          typeof errorData === 'string'
            ? errorData
            : err.response?.data?.error || 'Erreur lors de la connexion'
        );
      } catch {
        setError(err.response?.data?.error || err.message || 'Erreur lors de la connexion');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="card w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">📚 Gestion des Étudiants</h1>
          <p className="text-gray-600">Connectez-vous à votre compte</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="label">
              Adresse email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="votre@email.com"
              required
              disabled={loading}
            />
          </div>

          {/* Mot de passe */}
          <div>
            <label htmlFor="password" className="label">
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="••••••••"
              required
              disabled={loading}
            />
          </div>

          {/* Bouton de connexion */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Connexion en cours...' : 'Se connecter'}
          </button>
        </form>

        {/* Lien inscription */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Pas encore de compte?{' '}
            <Link href="/signup" className="text-blue-600 hover:text-blue-800 font-semibold">
              S'inscrire
            </Link>
          </p>
        </div>

        {/* Demo Credentials */}
        <div className="mt-8 pt-6 border-t border-gray-300">
          <p className="text-center text-sm text-gray-600 mb-4 font-semibold">📌 Démonstration</p>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="w-full bg-blue-50 border border-blue-200 rounded-lg p-4 hover:bg-blue-100 transition-colors text-left"
          >
            <p className="text-sm text-gray-700 mb-2">
              <strong>Email:</strong> <code className="bg-white px-2 py-1 rounded text-blue-600">rayane@esisa.ma</code>
            </p>
            <p className="text-sm text-gray-700 mb-2">
              <strong>Mot de passe:</strong> <code className="bg-white px-2 py-1 rounded text-blue-600">rayane123</code>
            </p>
            <p className="text-xs text-blue-600 font-semibold mt-2">👆 Cliquez pour remplir automatiquement</p>
          </button>
        </div>
      </div>
    </div>
  );
}
