import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import RutaProtegida from './components/RutaProtegida';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Ventas from './pages/Ventas';
import Contabilidad from './pages/Contabilidad';
import Inventario from './pages/Inventario';
import Soporte from './pages/Soporte';
import Informes from './pages/Informes';
import Usuarios from './pages/Usuarios';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<RutaProtegida><Dashboard /></RutaProtegida>} />
        <Route path="/crm" element={<RutaProtegida ruta="/crm"><CRM /></RutaProtegida>} />
        <Route path="/ventas" element={<RutaProtegida ruta="/ventas"><Ventas /></RutaProtegida>} />
        <Route path="/contabilidad" element={<RutaProtegida ruta="/contabilidad"><Contabilidad /></RutaProtegida>} />
        <Route path="/inventario" element={<RutaProtegida ruta="/inventario"><Inventario /></RutaProtegida>} />
        <Route path="/soporte" element={<RutaProtegida ruta="/soporte"><Soporte /></RutaProtegida>} />
        <Route path="/informes" element={<RutaProtegida ruta="/informes"><Informes /></RutaProtegida>} />
        <Route path="/usuarios" element={<RutaProtegida ruta="/usuarios"><Usuarios /></RutaProtegida>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}
