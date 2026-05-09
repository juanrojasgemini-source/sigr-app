function Orders() {
  return (
    <div className="orders-view">
      <h2 style={{ marginBottom: '24px', fontSize: '1.75rem' }}>Gestión de Pedidos</h2>
      <div className="glass-panel">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Mesa/Origen</th>
                <th>Detalle del Pedido</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mesa 4</td>
                <td>2x Lomo Saltado, 2x Chicha Morada</td>
                <td>$45.00</td>
                <td><span className="badge pending">En Cocina</span></td>
                <td><button className="btn" style={{ padding: '6px 12px', fontSize: '0.75rem', width: 'auto' }}>Avanzar</button></td>
              </tr>
              <tr>
                <td>Delivery (App)</td>
                <td>1x Ceviche Mixto</td>
                <td>$15.00</td>
                <td><span className="badge pending">Esperando Repartidor</span></td>
                <td><button className="btn" style={{ padding: '6px 12px', fontSize: '0.75rem', width: 'auto' }}>Despachar</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default Orders;
