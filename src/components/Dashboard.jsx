import { Utensils, ShoppingBag, DollarSign, Users } from 'lucide-react';

function Dashboard() {
  return (
    <div className="dashboard-view">
      <h2 style={{ marginBottom: '24px', fontSize: '1.75rem' }}>Panel General</h2>
      
      <div className="stats-grid">
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa' }}>
            <ShoppingBag size={24} />
          </div>
          <div className="stat-info">
            <h3>Pedidos Hoy</h3>
            <p>42</p>
          </div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }}>
            <DollarSign size={24} />
          </div>
          <div className="stat-info">
            <h3>Ingresos</h3>
            <p>$1,250.00</p>
          </div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24' }}>
            <Users size={24} />
          </div>
          <div className="stat-info">
            <h3>Reservas</h3>
            <p>12</p>
          </div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(168, 85, 247, 0.2)', color: '#c084fc' }}>
            <Utensils size={24} />
          </div>
          <div className="stat-info">
            <h3>Platos Activos</h3>
            <p>38</p>
          </div>
        </div>
      </div>

      <div className="glass-panel">
        <h3 style={{ marginBottom: '16px' }}>Actividad Reciente</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Tipo</th>
                <th>Detalle</th>
                <th>Estado</th>
                <th>Hora</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#1042</td>
                <td>Pedido</td>
                <td>Mesa 4 - Lomo Saltado</td>
                <td><span className="badge completed">Completado</span></td>
                <td>13:45</td>
              </tr>
              <tr>
                <td>#1043</td>
                <td>Reserva</td>
                <td>Mesa 2 - 4 personas</td>
                <td><span className="badge pending">Pendiente</span></td>
                <td>14:00</td>
              </tr>
              <tr>
                <td>#1044</td>
                <td>Pedido</td>
                <td>Delivery - Ceviche Mixto</td>
                <td><span className="badge pending">En Cocina</span></td>
                <td>14:15</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
