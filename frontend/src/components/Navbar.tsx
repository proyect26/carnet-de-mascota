import { Link, useNavigate } from 'react-router-dom';
import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';

const Navbar = () => {
  const { theme, setTheme } = useThemeStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit', fontWeight: 'bold', fontSize: '1.2rem' }}>
          🐾 Mi Carnet
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="theme-selector">
          <button 
            onClick={() => setTheme('child')} 
            className="btn" 
            style={{ padding: '0.5rem', opacity: theme === 'child' ? 1 : 0.5, borderRadius: '50%' }}
            title="Tema Niño"
          >👶</button>
          <button 
            onClick={() => setTheme('teen')} 
            className="btn" 
            style={{ padding: '0.5rem', opacity: theme === 'teen' ? 1 : 0.5, borderRadius: '0' }}
            title="Tema Adolescente"
          >👽</button>
          <button 
            onClick={() => setTheme('adult')} 
            className="btn" 
            style={{ padding: '0.5rem', opacity: theme === 'adult' ? 1 : 0.5 }}
            title="Tema Adulto"
          >💼</button>
        </div>

        {user ? (
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span>Hola, {user.username}</span>
            <button onClick={handleLogout} className="btn" style={{ background: '#ef4444' }}>Salir</button>
          </div>
        ) : (
          <div>
            <Link to="/login" className="btn" style={{ marginRight: '0.5rem' }}>Login</Link>
            <Link to="/register" className="btn">Registro</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;