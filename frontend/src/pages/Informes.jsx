import { useEffect, useState, useMemo } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend);

export default function Informes() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/informes/resumen').then(r => setData(r.data)).catch(() => {});
  }, []);

  const fmt = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

  const barData = useMemo(() => {
    if (!data) return null;
    const agrupar = {};
    data.ventasPorMes.forEach(v => {
      const mes = new Date(v.fecha).toLocaleString('es-CO', { month: 'short' });
      agrupar[mes] = (agrupar[mes] || 0) + v.monto;
    });
    return {
      labels: Object.keys(agrupar),
      datasets: [{ label: 'Ventas COP', data: Object.values(agrupar), backgroundColor: '#2563eb', borderRadius: 6 }]
    };
  }, [data]);

  const pieData = useMemo(() => {
    if (!data) return null;
    const agrupar = {};
    data.gastosPorCategoria.forEach(g => { agrupar[g.categoria] = (agrupar[g.categoria] || 0) + g.monto; });
    return {
      labels: Object.keys(agrupar),
      datasets: [{ data: Object.values(agrupar), backgroundColor: ['#fb923c', '#38bdf8', '#facc15', '#86efac', '#c4b5fd'] }]
    };
  }, [data]);

  return (
    <DashboardLayout>
      <div className="page-header"><h2>Informes</h2></div>

      {data && (
        <>
          <div className="kpi-grid">
            <div className="kpi-card"><div className="kpi-icon green">💰</div><div><div className="kpi-value">{fmt(data.kpis.ingresosMes)}</div><div className="kpi-label">Ingresos totales</div></div></div>
            <div className="kpi-card"><div className="kpi-icon orange">🛒</div><div><div className="kpi-value">{data.kpis.totalVentas}</div><div className="kpi-label">Ventas realizadas</div></div></div>
            <div className="kpi-card"><div className="kpi-icon blue">👥</div><div><div className="kpi-value">{data.kpis.totalClientes}</div><div className="kpi-label">Clientes activos</div></div></div>
            <div className="kpi-card"><div className="kpi-icon purple">🎧</div><div><div className="kpi-value">{data.kpis.ticketsAbiertos}</div><div className="kpi-label">Tickets abiertos</div></div></div>
          </div>

          <div className="charts-grid">
            <div className="chart-card">
              <h3>Ventas por mes</h3>
              {barData && <Bar data={barData} options={{ plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }} />}
            </div>
            <div className="chart-card">
              <h3>Distribución de gastos</h3>
              {pieData && <Pie data={pieData} />}
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
