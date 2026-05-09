function Reservations() {
  return (
    <div className="reservations-view">
      <h2 style={{ marginBottom: '24px', fontSize: '1.75rem' }}>Reservas</h2>
      <div className="glass-panel">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Fecha y Hora</th>
                <th>Personas</th>
                <th>Contacto</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>María Gómez</td>
                <td>Hoy, 20:00</td>
                <td>4</td>
                <td>555-0192</td>
                <td><span className="badge completed">Confirmada</span></td>
              </tr>
              <tr>
                <td>Carlos Ruiz</td>
                <td>Mañana, 19:30</td>
                <td>2</td>
                <td>555-9834</td>
                <td><span className="badge pending">Pendiente</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default Reservations;
