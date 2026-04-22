import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link to={user ? '/dashboard' : '/login'} className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-bold text-white shadow-soft">
            A
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Citas</p>
            <p className="text-lg font-bold text-slate-950">App de Gestión</p>
          </div>
        </Link>

        {!user ? (
          <div className="flex flex-wrap items-center gap-3">
            <Link className="text-sm font-medium text-slate-600 transition hover:text-slate-950" to="/login">
              Iniciar sesión
            </Link>
            <Link className="text-sm font-medium text-slate-600 transition hover:text-slate-950" to="/register">
              Registrarse
            </Link>
            <Link to="/register">
              <Button size="sm">Crear cuenta</Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              <span className="font-semibold text-slate-900">{user.fullName}</span>
              <span className="mx-2 text-slate-300">•</span>
              <span className="capitalize">{user.role}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
