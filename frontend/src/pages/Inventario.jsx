import { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Inventario() {
  const { usuario } = useAuth();
  const [productos, setProductos] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '', stock: '', categoria: '' });
  const [error, setError] = useState('');

  const puedeCrear = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/inventario')?.puede_crear;
  const puedeEditar = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/inventario')?.puede_editar;
  const puedeEliminar = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/inventario')?.puede_eliminar;

  const cargar = () => api.get('/inventario').then(r => setProductos(r.data)).catch(() => {});
  useEffect(() => { cargar(); }, []);

  const fmt = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

  const abrirCrear = () => { setEditando(null); setForm({ nombre: '', descripcion: '', precio: '', stock: 0, categoria: '' }); setModal(true); setError(''); };

  const guardar = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editando) await api.put(`/inventario/${editando.id}`, form);
      else await api.post('/inventario', form);
      setModal(false);
      cargar();
    } catch (err) { setError(err.response?.data?.message || 'Error al guardar'); }
  };

  const eliminar = async id => {
    if (!confirm('¿Desactivar este producto?')) return;
    await api.delete(`/inventario/${id}`).catch(() => {});
    cargar();
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h2>Inventario</h2>
        {puedeCrear && <button className="btn-primary" onClick={abrirCrear}>+ Nuevo producto</button>}
      </div>

      <div className="table-container">
        <table>
          <thead><tr><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th>{(puedeEditar || puedeEliminar) && <th>Acciones</th>}</tr></thead>
          <tbody>
            {productos.map(p => (
              <tr key={p.id}>
                <td><strong>{p.nombre}</strong><br /><span style={{ fontSize: 12, color: '#94a3b8' }}>{p.descripcion}</span></td>
                <td>{p.categoria ? <span className="badge badge-blue">{p.categoria}</span> : '—'}</td>
                <td>{fmt(p.precio)}</td>
                <td><span className={`badge ${p.stock > 10 ? 'badge-green' : p.stock > 0 ? 'badge-yellow' : 'badge-red'}`}>{p.stock}</span></td>
                {(puedeEditar || puedeEliminar) && (
                  <td style={{ display: 'flex', gap: 6 }}>
                    {puedeEditar && <button className="btn-secondary" onClick={() => { setEditando(p); setForm({ nombre: p.nombre, descripcion: p.descripcion || '', precio: p.precio, stock: p.stock, categoria: p.categoria || '' }); setModal(true); setError(''); }}>Editar</button>}
                    {puedeEliminar && <button className="btn-danger" onClick={() => eliminar(p.id)}>Desactivar</button>}
                  </td>
                )}
              </tr>
            ))}
            {productos.length === 0 && <tr><td colSpan={5}><div className="empty-state"><p>No hay productos</p></div></td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editando ? 'Editar producto' : 'Nuevo producto'}</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={guardar}>
              <div className="form-group"><label>Nombre *</label><input value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required /></div>
              <div className="form-group"><label>Descripción</label><textarea rows={2} value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} /></div>
              <div className="form-group"><label>Precio *</label><input type="number" value={form.precio} onChange={e => setForm({...form, precio: e.target.value})} required /></div>
              <div className="form-group"><label>Stock</label><input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} /></div>
              <div className="form-group"><label>Categoría</label><input value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} /></div>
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
