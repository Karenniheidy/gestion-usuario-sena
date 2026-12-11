import { useAuth } from '../../context/useAuth';

export const InstructorDashboard = () => {
  const { usuario, token } = useAuth();
  const persona = usuario?.persona || {};

  return (
    <div>
      <section className="saludo mb-4">
        <p className="mb-1 small text-uppercase opacity-75">Panel de control</p>
        <h3 className="mb-2">Prof. {persona.nombres} {persona.apellidos}</h3>
        <p className="mb-0 opacity-75">
          Sesión iniciada como <strong>{usuario?.tipo}</strong>. Desde aquí puedes administrar tus grupos y evaluaciones.
        </p>
      </section>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono azul">
              <i className="bi bi-person-workspace"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Usuario del sistema</p>
              <p className="tarjeta-stat__valor">{usuario?.username}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono">
              <i className="bi bi-envelope"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Correo institucional</p>
              <p className="tarjeta-stat__valor">{persona.correo}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono">
              <i className="bi bi-shield-check"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Estado de cuenta</p>
              <span className="badge bg-success badge-estado">{usuario?.estado}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tarjeta-seccion">
        <div className="tarjeta-seccion__titulo">Sesión activa</div>
        <div className="p-3">
          <small className="text-muted d-block mb-2">Token Bearer para peticiones protegidas</small>
          <code className="token-caja">{token}</code>
        </div>
      </div>
    </div>
  );
};
