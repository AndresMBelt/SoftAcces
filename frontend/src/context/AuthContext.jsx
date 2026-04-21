import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/auth/me')
        .then(res => setUsuario(res.data))
        .catch(() => { localStorage.clear(); setUsuario(null); })
        .finally(() => setCargando(false));
    } else {
      setCargando(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    setUsuario(res.data.usuario);
    return res.data.usuario;
  };

  const logout = () => {
    localStorage.clear();
    setUsuario(null);
  };

  const tieneAcceso = (ruta) => {
    if (!usuario) return false;
    if (usuario.rol_id === 1) return true;
    return usuario.modulos?.some(m => m.ruta === ruta && m.puede_ver);
  };

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, logout, tieneAcceso }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
