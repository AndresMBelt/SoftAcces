import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import logo from '../assets/LogoSinFondo.png';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [modo, setModo] = useState('login');
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async e => {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error de conexión');
    } finally {
      setCargando(false);
    }
  };

  const handleRegister = async e => {
    e.preventDefault();
    setError('');
    setExito('');
    setCargando(true);
    try {
      await api.post('/auth/register', { nombre: form.nombre, email: form.email, password: form.password });
      setExito('Registro exitoso. Espera que el administrador te asigne un rol.');
      setModo('login');
      setForm({ nombre: '', email: '', password: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrarse');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={logo} alt="SoftAcces" className="login-logo" />
        <h2>{modo === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}</h2>
        <p className="subtitle">{modo === 'login' ? 'Ingresa tus credenciales para continuar' : 'Completa los datos para registrarte'}</p>

        {error && <div className="alert alert-error">{error}</div>}
        {exito && <div className="alert alert-success">{exito}</div>}

        {modo === 'login' ? (
          <form onSubmit={handleLogin}>
            <input name="email" type="email" placeholder="Correo electrónico" value={form.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required />
            <button className="btn-primary" type="submit" disabled={cargando}>{cargando ? 'Ingresando...' : 'Ingresar'}</button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <input name="nombre" type="text" placeholder="Nombre completo" value={form.nombre} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Correo electrónico" value={form.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required />
            <button className="btn-primary" type="submit" disabled={cargando}>{cargando ? 'Registrando...' : 'Registrarme'}</button>
          </form>
        )}

        <div className="login-divider">o</div>

        {modo === 'login' ? (
          <button className="link-register" onClick={() => { setModo('register'); setError(''); setExito(''); }}>
            ¿No tienes cuenta? Regístrate
          </button>
        ) : (
          <button className="link-register" onClick={() => { setModo('login'); setError(''); setExito(''); }}>
            ¿Ya tienes cuenta? Inicia sesión
          </button>
        )}
      </div>
    </div>
  );
}
