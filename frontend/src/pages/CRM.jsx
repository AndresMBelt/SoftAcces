import { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function CRM() {
  const { usuario } = useAuth();
  const [clientes, setClientes] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', empresa: '' });
  const [error, setError] = useState('');

  const puedeCrear = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/crm')?.puede_crear;
  const puedeEditar = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/crm')?.puede_editar;
  const puedeEliminar = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/crm')?.puede_eliminar;

  const cargar = () => api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});

  useEffect(() => { cargar(); }, []);

  const abrirCrear = () => { setEditando(null); setForm({ nombre: '', email: '', telefono: '', empresa: '' }); setModal(true); setError(''); };
  const abrirEditar = (c) => { setEditando(c); setForm({ nombre: c.nombre, email: c.email || '', telefono: c.telefono || '', empresa: c.empresa || '' }); setModal(true); setError(''); };

  const guardar = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editando) await api.put(`/clientes/${editando.id}`, form);
      else await api.post('/clientes', form);
      setModal(false);
      cargar();
    } catch (err) { setError(err.response?.data?.message || 'Error al guardar'); }
  };

  const eliminar = async id => {
    if (!confirm('¿Eliminar cliente?')) return;
    await api.delete(`/clientes/${id}`).catch(() => {});
    cargar();
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h2>CRM — Clientes</h2>
        {puedeCrear && <button className="btn-primary" onClick={abrirCrear}>+ Nuevo cliente</button>}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Empresa</th><th>Estado</th>{(puedeEditar || puedeEliminar) && <th>Acciones</th>}</tr>
          </thead>
          <tbody>
            {clientes.map(c => (
              <tr key={c.id}>
                <td><strong>{c.nombre}</strong></td>
                <td>{c.email || '—'}</td>
                <td>{c.telefono || '—'}</td>
                <td>{c.empresa || '—'}</td>
                <td><span className={`badge ${c.estado === 'activo' ? 'badge-green' : 'badge-gray'}`}>{c.estado}</span></td>
                {(puedeEditar || puedeEliminar) && (
                  <td style={{ display: 'flex', gap: 6 }}>
                    {puedeEditar && <button className="btn-secondary" onClick={() => abrirEditar(c)}>Editar</button>}
                    {puedeEliminar && <button className="btn-danger" onClick={() => eliminar(c.id)}>Eliminar</button>}
                  </td>
                )}
              </tr>
            ))}
            {clientes.length === 0 && <tr><td colSpan={6}><div className="empty-state"><p>No hay clientes registrados</p></div></td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editando ? 'Editar cliente' : 'Nuevo cliente'}</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={guardar}>
              <div className="form-group"><label>Nombre *</label><input value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required /></div>
              <div className="form-group"><label>Email</label><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
              <div className="form-group"><label>Teléfono</label><input value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} /></div>
              <div className="form-group"><label>Empresa</label><input value={form.empresa} onChange={e => setForm({...form, empresa: e.target.value})} /></div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setModal(false)}>Cancelar</button>
                <button type="submit" className="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
