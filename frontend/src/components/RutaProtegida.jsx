import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RutaProtegida({ children, ruta }) {
  const { usuario, cargando } = useAuth();

  if (cargando) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!usuario) return <Navigate to="/" replace />;
  if (ruta && !( usuario.rol_id === 1 || usuario.modulos?.some(m => m.ruta === ruta && m.puede_ver))) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
