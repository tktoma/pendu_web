import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
    const location = useLocation();
    
    const isActive = (path) => {
        return location.pathname === path ? 'text-primary font-bold' : 'text-dark hover:text-primary';
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-bold text-primary">Jeu du Pendu</span>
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
                </div>
            </div>

            {/* Mobile menu */}
            <div className="sm:hidden">
                <div className="pt-2 pb-3 space-y-1">
                    <Link
                        to="/"
                        className={`${isActive('/')} block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                    >
                        Accueil
                    </Link>
                    <Link
                        to="/modifierListe"
                        className={`${isActive('/modifierListe')} block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                    >
                        Modifier la liste
                    </Link>
                </div>
            </div>
        </nav>
    );
};
