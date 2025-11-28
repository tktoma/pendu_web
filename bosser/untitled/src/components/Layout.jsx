import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'text-primary font-bold' : 'text-dark hover:text-primary';
    };

    return (
        <div className="min-h-screen flex flex-col bg-light">
            {/* En-tête */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 flex items-center">
                                <Link to="/" className="text-xl font-bold text-primary">
                                    Jeu du Pendu
                                </Link>
                            </div>
                            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                <Link
                                    to="/"
                                    className={`${isActive('/')} border-b-2 border-transparent hover:border-primary px-1 pt-1 text-sm font-medium`}
                                >
                                    Accueil
                                </Link>
                                <Link
                                    to="/modifierListe"
                                    className={`${isActive('/modifierListe')} border-b-2 border-transparent hover:border-primary px-1 pt-1 text-sm font-medium ml-8`}
                                >
                                    Modifier la liste
                                </Link>
                            </div>
                        </div>
                        <div className="-mr-2 flex items-center sm:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-dark hover:text-primary focus:outline-none"
                                aria-expanded="false"
                            >
                                <span className="sr-only">Ouvrir le menu principal</span>
                                <svg
                                    className={`${isMobileMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                                <svg
                                    className={`${isMobileMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Menu mobile */}
                <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} sm:hidden`}>
                    <div className="pt-2 pb-3 space-y-1">
                        <Link
                            to="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`${isActive('/')} block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                        >
                            Accueil
                        </Link>
                        <Link
                            to="/modifierListe"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`${isActive('/modifierListe')} block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                        >
                            Modifier la liste
                        </Link>
                    </div>
                </div>
            </header>

            {/* Contenu principal */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Pied de page */}
            <footer className="bg-dark text-light py-8">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <h3 className="text-xl font-bold text-primary">MON SITE</h3>
                            <p className="text-gray-400">Le jeu du pendu en ligne</p>
                        </div>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-primary transition-colors">Mentions légales</a>
                            <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
                            <a href="#" className="hover:text-primary transition-colors">Contact</a>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-400">
                        <p>&copy; {new Date().getFullYear()} Tous droits réservés</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
