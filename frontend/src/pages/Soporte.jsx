import { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Soporte() {
  const { usuario } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ cliente_id: '', titulo: '', descripcion: '', prioridad: 'media' });
  const [error, setError] = useState('');

  const puedeCrear = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/soporte')?.puede_crear;
  const puedeEditar = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/soporte')?.puede_editar;

  const cargar = () => {
    api.get('/soporte').then(r => setTickets(r.data)).catch(() => {});
    api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});
  };
  useEffect(() => { cargar(); }, []);

  const guardar = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editando) await api.put(`/soporte/${editando.id}`, form);
      else await api.post('/soporte', form);
      setModal(false);
      cargar();
    } catch (err) { setError(err.response?.data?.message || 'Error al guardar'); }
  };

  const prioridadBadge = { baja: 'badge-green', media: 'badge-blue', alta: 'badge-yellow', critica: 'badge-red' };
  const estadoBadge = { abierto: 'badge-blue', en_proceso: 'badge-yellow', resuelto: 'badge-green', cerrado: 'badge-gray' };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h2>Soporte técnico</h2>
        {puedeCrear && <button className="btn-primary" onClick={() => { setEditando(null); setForm({ cliente_id: '', titulo: '', descripcion: '', prioridad: 'media' }); setModal(true); setError(''); }}>+ Nuevo ticket</button>}
      </div>

      <div className="table-container">
        <table>
          <thead><tr><th>Título</th><th>Cliente</th><th>Prioridad</th><th>Estado</th><th>Fecha</th>{puedeEditar && <th>Acciones</th>}</tr></thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id}>
                <td><strong>{t.titulo}</strong></td>
                <td>{t.cliente?.nombre || '—'}</td>
                <td><span className={`badge ${prioridadBadge[t.prioridad]}`}>{t.prioridad}</span></td>
                <td><span className={`badge ${estadoBadge[t.estado]}`}>{t.estado.replace('_', ' ')}</span></td>
                <td>{new Date(t.created_at).toLocaleDateString('es-CO')}</td>
                {puedeEditar && (
                  <td>
                    <button className="btn-secondary" onClick={() => { setEditando(t); setForm({ cliente_id: t.cliente_id || '', titulo: t.titulo, descripcion: t.descripcion || '', prioridad: t.prioridad, estado: t.estado }); setModal(true); setError(''); }}>Editar</button>
                  </td>
                )}
              </tr>
            ))}
            {tickets.length === 0 && <tr><td colSpan={6}><div className="empty-state"><p>No hay tickets registrados</p></div></td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editando ? 'Editar ticket' : 'Nuevo ticket'}</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={guardar}>
              <div className="form-group"><label>Cliente</label>
                <select value={form.cliente_id} onChange={e => setForm({...form, cliente_id: e.target.value})}>
                  <option value="">Sin cliente</option>
                  {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
              </div>
              <div className="form-group"><label>Título *</label><input value={form.titulo} onChange={e => setForm({...form, titulo: e.target.value})} required /></div>
              <div className="form-group"><label>Descripción</label><textarea rows={3} value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} /></div>
              <div className="form-group"><label>Prioridad</label>
                <select value={form.prioridad} onChange={e => setForm({...form, prioridad: e.target.value})}>
                  <option value="baja">Baja</option><option value="media">Media</option><option value="alta">Alta</option><option value="critica">Crítica</option>
                </select>
              </div>
              {editando && (
                <div className="form-group"><label>Estado</label>
                  <select value={form.estado} onChange={e => setForm({...form, estado: e.target.value})}>
                    <option value="abierto">Abierto</option><option value="en_proceso">En proceso</option><option value="resuelto">Resuelto</option><option value="cerrado">Cerrado</option>
                  </select>
                </div>
              )}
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
