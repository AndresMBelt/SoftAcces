import { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [modal, setModal] = useState(null);
  const [rolSeleccionado, setRolSeleccionado] = useState('');
  const [msg, setMsg] = useState('');

  const cargar = () => {
    api.get('/usuarios').then(r => setUsuarios(r.data)).catch(() => {});
    api.get('/roles').then(r => setRoles(r.data)).catch(() => {});
  };

  useEffect(() => { cargar(); }, []);

  const asignarRol = async () => {
    try {
      await api.put(`/usuarios/${modal.id}/rol`, { rol_id: rolSeleccionado || null });
      setMsg('Rol actualizado');
      setModal(null);
      cargar();
    } catch { setMsg('Error al actualizar'); }
  };

  const toggleActivo = async (id) => {
    await api.put(`/usuarios/${id}/toggle`).catch(() => {});
    cargar();
  };

  const eliminar = async (id) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    await api.delete(`/usuarios/${id}`).catch(() => {});
    cargar();
  };

  const getRolNombre = (u) => u.rol?.nombre || <span className="badge badge-yellow">Sin rol</span>;

  return (
    <DashboardLayout>
      <div className="page-header"><h2>Gestión de usuarios</h2></div>
      {msg && <div className="alert alert-success" style={{ marginBottom: 16 }}>{msg}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nombre</th><th>Email</th><th>Rol</th><th>Estado</th><th>Registro</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(u => (
              <tr key={u.id}>
                <td><strong>{u.nombre}</strong></td>
                <td>{u.email}</td>
                <td>{u.rol ? <span className="badge badge-blue">{u.rol.nombre}</span> : <span className="badge badge-yellow">Sin rol</span>}</td>
                <td><span className={`badge ${u.activo ? 'badge-green' : 'badge-red'}`}>{u.activo ? 'Activo' : 'Inactivo'}</span></td>
                <td>{new Date(u.created_at).toLocaleDateString('es-CO')}</td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button className="btn-secondary" onClick={() => { setModal(u); setRolSeleccionado(u.rol_id || ''); }}>Rol</button>
                  <button className="btn-secondary" onClick={() => toggleActivo(u.id)}>{u.activo ? 'Desactivar' : 'Activar'}</button>
                  <button className="btn-danger" onClick={() => eliminar(u.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {usuarios.length === 0 && (
              <tr><td colSpan={6} className="empty-state"><p>No hay usuarios registrados</p></td></tr>
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Asignar rol a {modal.nombre}</h3>
            <div className="form-group">
              <label>Rol</label>
              <select value={rolSeleccionado} onChange={e => setRolSeleccionado(e.target.value)}>
                <option value="">Sin rol (pendiente)</option>
                {roles.map(r => <option key={r.id} value={r.id}>{r.nombre}</option>)}
              </select>
            </div>
            {roles.map(r => (
              <div key={r.id} style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
                <strong>{r.nombre}:</strong> {r.descripcion}
              </div>
            ))}
            <div className="form-actions">
              <button className="btn-secondary" onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn-primary" onClick={asignarRol}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
