import { DollarSign, TrendingUp } from 'lucide-react';

function Reports() {
  return (
    <div className="reports-view">
      <h2 style={{ marginBottom: '24px', fontSize: '1.75rem' }}>Reportes y Caja</h2>
      
      <div className="stats-grid">
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }}>
            <DollarSign size={24} />
          </div>
          <div className="stat-info">
            <h3>Caja Actual</h3>
            <p>$1,250.00</p>
          </div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa' }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <h3>Crecimiento Diario</h3>
            <p>+12.5%</p>
          </div>
        </div>
      </div>

      <div className="glass-panel">
        <h3 style={{ marginBottom: '16px' }}>Cierre de Caja Operativo</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Validación del cierre de caja del turno actual. Todo cuadra correctamente.
        </p>
        <button className="btn" style={{ width: 'auto' }}>Ejecutar Cierre de Caja Z</button>
      </div>
    </div>
  );
}
export default Reports;
