import { useState } from 'react';
import { 
  LayoutDashboard, 
  Utensils, 
  ShoppingBag, 
  CalendarDays, 
  BarChart3, 
  LogOut 
} from 'lucide-react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Menu from './components/Menu';
import Orders from './components/Orders';
import Reservations from './components/Reservations';
import Reports from './components/Reports';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  if (!isAuthenticated) {
    return <Auth onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'menu': return <Menu />;
      case 'orders': return <Orders />;
      case 'reservations': return <Reservations />;
      case 'reports': return <Reports />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>SIGR</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>Restaurante v1.0-alpha</p>
        </div>
        <nav className="nav-links">
          <div className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentView('dashboard')}>
            <LayoutDashboard size={20} />
            <span>Panel General</span>
          </div>
          <div className={`nav-item ${currentView === 'menu' ? 'active' : ''}`} onClick={() => setCurrentView('menu')}>
            <Utensils size={20} />
            <span>Menú Digital</span>
          </div>
          <div className={`nav-item ${currentView === 'orders' ? 'active' : ''}`} onClick={() => setCurrentView('orders')}>
            <ShoppingBag size={20} />
            <span>Pedidos</span>
          </div>
          <div className={`nav-item ${currentView === 'reservations' ? 'active' : ''}`} onClick={() => setCurrentView('reservations')}>
            <CalendarDays size={20} />
            <span>Reservas</span>
          </div>
          <div className={`nav-item ${currentView === 'reports' ? 'active' : ''}`} onClick={() => setCurrentView('reports')}>
            <BarChart3 size={20} />
            <span>Reportes y Caja</span>
          </div>
          
          <div className="nav-item logout" onClick={() => setIsAuthenticated(false)}>
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </div>
        </nav>
      </aside>
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
