// Page d'accueil - Redirection automatique
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const token = Cookies.get('token');

    if (token) {
      // Rediriger vers le dashboard
      router.push('/dashboard');
    } else {
      // Rediriger vers la connexion
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">📚 Gestion des Étudiants</h1>
        <p className="text-gray-600 text-lg">Redirection en cours...</p>
      </div>
    </div>
  );
}
