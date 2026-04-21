import { useEffect, useState, useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend } from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const [resumen, setResumen] = useState(null);

  useEffect(() => {
    api.get('/informes/resumen').then(r => setResumen(r.data)).catch(() => {});
  }, []);

  const lineData = useMemo(() => {
    if (!resumen) return null;
    const agrupar = {};
    resumen.ventasPorMes.forEach(v => {
      const mes = new Date(v.fecha).toLocaleString('es-CO', { month: 'short', year: '2-digit' });
      agrupar[mes] = (agrupar[mes] || 0) + v.monto;
    });
    return {
      labels: Object.keys(agrupar),
      datasets: [{ label: 'Ventas', data: Object.values(agrupar), borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.1)', tension: 0.4, fill: true }]
    };
  }, [resumen]);

  const pieData = useMemo(() => {
    if (!resumen) return null;
    const agrupar = {};
    resumen.gastosPorCategoria.forEach(g => { agrupar[g.categoria] = (agrupar[g.categoria] || 0) + g.monto; });
    return {
      labels: Object.keys(agrupar),
      datasets: [{ data: Object.values(agrupar), backgroundColor: ['#fb923c', '#38bdf8', '#facc15', '#86efac', '#c4b5fd'] }]
    };
  }, [resumen]);

  const fmt = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

  return (
    <DashboardLayout>
      <div className="page-header"><h2>Resumen general</h2></div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon orange">🛒</div>
          <div><div className="kpi-value">{resumen?.kpis.totalVentas ?? '—'}</div><div className="kpi-label">Total ventas</div></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon blue">👥</div>
          <div><div className="kpi-value">{resumen?.kpis.totalClientes ?? '—'}</div><div className="kpi-label">Clientes</div></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon green">💰</div>
          <div><div className="kpi-value">{resumen ? fmt(resumen.kpis.ingresosMes) : '—'}</div><div className="kpi-label">Ingresos totales</div></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon purple">🎧</div>
          <div><div className="kpi-value">{resumen?.kpis.ticketsAbiertos ?? '—'}</div><div className="kpi-label">Tickets abiertos</div></div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Evolución de ventas</h3>
          {lineData ? <Line data={lineData} options={{ plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }} /> : <p style={{ color: '#94a3b8' }}>Cargando...</p>}
        </div>
        <div className="chart-card">
          <h3>Distribución de gastos</h3>
          {pieData ? <Pie data={pieData} /> : <p style={{ color: '#94a3b8' }}>Cargando...</p>}
        </div>
      </div>
    </DashboardLayout>
  );
}
