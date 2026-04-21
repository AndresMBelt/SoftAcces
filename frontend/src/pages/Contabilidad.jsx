import { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Contabilidad() {
  const { usuario } = useAuth();
  const [gastos, setGastos] = useState([]);
  const [resumen, setResumen] = useState(null);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ categoria: '', descripcion: '', monto: '', fecha: '' });
  const [error, setError] = useState('');

  const puedeCrear = usuario?.rol_id === 1 || usuario?.modulos?.find(m => m.ruta === '/contabilidad')?.puede_crear;

  const cargar = () => {
    api.get('/contabilidad/gastos').then(r => setGastos(r.data)).catch(() => {});
    api.get('/contabilidad/resumen').then(r => setResumen(r.data)).catch(() => {});
  };

  useEffect(() => { cargar(); }, []);

  const fmt = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

  const guardar = async e => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/contabilidad/gastos', form);
      setModal(false);
      cargar();
    } catch (err) { setError(err.response?.data?.message || 'Error al guardar'); }
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h2>Contabilidad</h2>
        {puedeCrear && <button className="btn-primary" onClick={() => { setForm({ categoria: '', descripcion: '', monto: '', fecha: new Date().toISOString().split('T')[0] }); setModal(true); setError(''); }}>+ Nuevo gasto</button>}
      </div>

      {resumen && (
        <div className="kpi-grid" style={{ marginBottom: 24 }}>
          <div className="kpi-card"><div className="kpi-icon green">💰</div><div><div className="kpi-value">{fmt(resumen.totalVentas)}</div><div className="kpi-label">Ingresos totales</div></div></div>
          <div className="kpi-card"><div className="kpi-icon orange">💸</div><div><div className="kpi-value">{fmt(resumen.totalGastos)}</div><div className="kpi-label">Gastos totales</div></div></div>
          <div className="kpi-card"><div className="kpi-icon blue">📈</div><div><div className="kpi-value">{fmt(resumen.utilidad)}</div><div className="kpi-label">Utilidad neta</div></div></div>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead><tr><th>Fecha</th><th>Categoría</th><th>Descripción</th><th>Monto</th></tr></thead>
          <tbody>
            {gastos.map(g => (
              <tr key={g.id}>
                <td>{g.fecha}</td>
                <td><span className="badge badge-orange">{g.categoria}</span></td>
                <td>{g.descripcion || '—'}</td>
                <td><strong>{fmt(g.monto)}</strong></td>
              </tr>
            ))}
            {gastos.length === 0 && <tr><td colSpan={4}><div className="empty-state"><p>No hay gastos registrados</p></div></td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Nuevo gasto</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={guardar}>
              <div className="form-group"><label>Categoría *</label><input value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} required /></div>
              <div className="form-group"><label>Descripción</label><input value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} /></div>
              <div className="form-group"><label>Monto *</label><input type="number" value={form.monto} onChange={e => setForm({...form, monto: e.target.value})} required /></div>
              <div className="form-group"><label>Fecha *</label><input type="date" value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})} required /></div>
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
