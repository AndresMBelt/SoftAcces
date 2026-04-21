import { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Ventas() {
  const { usuario } = useAuth();
  const [ventas, setVentas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ cliente_id: '', monto: '', descripcion: '', fecha: '', estado: 'completada' });
  const [error, setError] = useState('');

  const puedeCrear = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/ventas')?.puede_crear;
  const puedeEditar = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/ventas')?.puede_editar;
  const puedeEliminar = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/ventas')?.puede_eliminar;

  const cargar = () => {
    api.get('/ventas').then(r => setVentas(r.data)).catch(() => {});
    api.get('/clientes').then(r => setClientes(r.data)).catch(() => {});
  };

  useEffect(() => { cargar(); }, []);

  const fmt = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

  const abrirCrear = () => { setEditando(null); setForm({ cliente_id: '', monto: '', descripcion: '', fecha: new Date().toISOString().split('T')[0], estado: 'completada' }); setModal(true); setError(''); };

  const guardar = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editando) await api.put(`/ventas/${editando.id}`, form);
      else await api.post('/ventas', form);
      setModal(false);
      cargar();
    } catch (err) { setError(err.response?.data?.message || 'Error al guardar'); }
  };

  const eliminar = async id => {
    if (!confirm('¿Eliminar esta venta?')) return;
    await api.delete(`/ventas/${id}`).catch(() => {});
    cargar();
  };

  const estadoBadge = { completada: 'badge-green', pendiente: 'badge-yellow', cancelada: 'badge-red' };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h2>Ventas</h2>
        {puedeCrear && <button className="btn-primary" onClick={abrirCrear}>+ Nueva venta</button>}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr><th>Fecha</th><th>Cliente</th><th>Monto</th><th>Descripción</th><th>Estado</th>{(puedeEditar || puedeEliminar) && <th>Acciones</th>}</tr>
          </thead>
          <tbody>
            {ventas.map(v => (
              <tr key={v.id}>
                <td>{v.fecha}</td>
                <td>{v.cliente?.nombre || '—'}</td>
                <td><strong>{fmt(v.monto)}</strong></td>
                <td>{v.descripcion || '—'}</td>
                <td><span className={`badge ${estadoBadge[v.estado]}`}>{v.estado}</span></td>
                {(puedeEditar || puedeEliminar) && (
                  <td style={{ display: 'flex', gap: 6 }}>
                    {puedeEditar && <button className="btn-secondary" onClick={() => { setEditando(v); setForm({ cliente_id: v.cliente_id || '', monto: v.monto, descripcion: v.descripcion || '', fecha: v.fecha, estado: v.estado }); setModal(true); setError(''); }}>Editar</button>}
                    {puedeEliminar && <button className="btn-danger" onClick={() => eliminar(v.id)}>Eliminar</button>}
                  </td>
                )}
              </tr>
            ))}
            {ventas.length === 0 && <tr><td colSpan={6}><div className="empty-state"><p>No hay ventas registradas</p></div></td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editando ? 'Editar venta' : 'Nueva venta'}</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={guardar}>
              <div className="form-group"><label>Cliente</label>
                <select value={form.cliente_id} onChange={e => setForm({...form, cliente_id: e.target.value})}>
                  <option value="">Sin cliente</option>
                  {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
              </div>
              <div className="form-group"><label>Monto *</label><input type="number" value={form.monto} onChange={e => setForm({...form, monto: e.target.value})} required /></div>
              <div className="form-group"><label>Descripción</label><input value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} /></div>
              <div className="form-group"><label>Fecha *</label><input type="date" value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})} required /></div>
              <div className="form-group"><label>Estado</label>
                <select value={form.estado} onChange={e => setForm({...form, estado: e.target.value})}>
                  <option value="completada">Completada</option>
                  <option value="pendiente">Pendiente</option>
                  <option value="cancelada">Cancelada</option>
                </select>
              </div>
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
