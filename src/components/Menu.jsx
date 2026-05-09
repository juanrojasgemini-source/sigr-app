import { Plus } from 'lucide-react';

function Menu() {
  return (
    <div className="menu-view">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.75rem' }}>Menú Digital</h2>
        <button className="btn" style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Nuevo Plato
        </button>
      </div>

      <div className="glass-panel">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>PLT-01</td>
                <td>Lomo Saltado Tradicional</td>
                <td>Platos Fuertes</td>
                <td>$18.50</td>
                <td><span className="badge completed">Disponible</span></td>
                <td><button className="btn" style={{ padding: '6px 12px', fontSize: '0.75rem', width: 'auto' }}>Editar</button></td>
              </tr>
              <tr>
                <td>PLT-02</td>
                <td>Ceviche Mixto</td>
                <td>Entradas</td>
                <td>$15.00</td>
                <td><span className="badge completed">Disponible</span></td>
                <td><button className="btn" style={{ padding: '6px 12px', fontSize: '0.75rem', width: 'auto' }}>Editar</button></td>
              </tr>
              <tr>
                <td>PLT-03</td>
                <td>Tiramisú</td>
                <td>Postres</td>
                <td>$8.00</td>
                <td><span className="badge cancelled">Agotado</span></td>
                <td><button className="btn" style={{ padding: '6px 12px', fontSize: '0.75rem', width: 'auto' }}>Editar</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Menu;
