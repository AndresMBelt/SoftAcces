import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/LogoSinFondo.png';
import './DashboardLayout.css';

const MENU = [
  { label: 'Inicio', ruta: '/dashboard', icon: '🏠' },
  { label: 'CRM', ruta: '/crm', icon: '👥' },
  { label: 'Ventas', ruta: '/ventas', icon: '🛒' },
  { label: 'Contabilidad', ruta: '/contabilidad', icon: '💰' },
  { label: 'Inventario', ruta: '/inventario', icon: '📦' },
  { label: 'Soporte', ruta: '/soporte', icon: '🎧' },
  { label: 'Informes', ruta: '/informes', icon: '📊' },
  { label: 'Usuarios', ruta: '/usuarios', icon: '⚙️' },
];

export default function DashboardLayout({ children }) {
  const { usuario, logout, tieneAcceso } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const menuVisible = MENU.filter(m => tieneAcceso(m.ruta));

  return (
    <div className="layout">
      <aside className="sidebar">
        <img src={logo} alt="SoftAcces" className="logo" />
        <nav>
          {menuVisible.map(m => (
            <NavLink key={m.ruta} to={m.ruta} className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              <span className="nav-icon">{m.icon}</span>
              <span>{m.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{usuario?.nombre?.charAt(0).toUpperCase()}</div>
            <div>
              <div className="user-name">{usuario?.nombre}</div>
              <div className="user-rol">{usuario?.rol}</div>
            </div>
          </div>
          <button className="btn-logout" onClick={handleLogout}>Salir</button>
        </div>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
