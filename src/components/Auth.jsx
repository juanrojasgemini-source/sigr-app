import { useState } from 'react';

function Auth({ onLogin }) {
  const [email, setEmail] = useState('admin@sigr.com');
  const [password, setPassword] = useState('123456');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-panel auth-box">
        <div>
          <h2>SIGR</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Sistema Integral de Gestión de Restaurante
          </p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="input-group">
            <label>Correo Electrónico</label>
            <input 
              type="email" 
              placeholder="admin@sigr.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="input-group">
            <label>Contraseña</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn" style={{ marginTop: '8px' }}>
            Iniciar Sesión
          </button>
        </form>
        
        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          Versión 1.0-alpha Línea Base
        </p>
      </div>
    </div>
  );
}

export default Auth;
