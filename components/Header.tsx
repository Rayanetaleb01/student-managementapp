// Composant Header - En-tête de l'application
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

interface HeaderProps {
  userName?: string;
}

export default function Header({ userName = 'Utilisateur' }: HeaderProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    // Supprimer le token
    Cookies.remove('token');
    // Rediriger vers la page de connexion
    router.push('/login');
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo/Titre */}
        <Link href="/dashboard" className="text-2xl font-bold text-blue-600">
          📚 Gestion des Étudiants
        </Link>

        {/* Menu pour mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-gray-700"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center gap-6">
          <span className="text-gray-700">Bienvenue, <strong>{userName}</strong></span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
          >
            <FiLogOut /> Déconnexion
          </button>
        </div>

        {/* Menu mobile */}
        {menuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white border-t-2 border-gray-200 p-4 md:hidden">
            <div className="flex flex-col gap-4">
              <span className="text-gray-700">Bienvenue, <strong>{userName}</strong></span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
              >
                <FiLogOut /> Déconnexion
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
