import { useAuth } from '../../context/useAuth';

export const AprendizDashboard = () => {
  const { usuario, token } = useAuth();
  const persona = usuario?.persona || {};

  return (
    <div>
      <section className="saludo mb-4">
        <p className="mb-1 small text-uppercase opacity-75">Bienvenido</p>
        <h3 className="mb-2">
          {persona.nombres} {persona.apellidos}
        </h3>
        <p className="mb-0 opacity-75">
          Has ingresado al entorno de formación con el rol de <strong>{usuario?.tipo}</strong>.
        </p>
      </section>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono">
              <i className="bi bi-person-badge"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Tipo de usuario</p>
              <p className="tarjeta-stat__valor">{usuario?.tipo}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono azul">
              <i className="bi bi-at"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Usuario</p>
              <p className="tarjeta-stat__valor">{usuario?.username}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono">
              <i className="bi bi-shield-check"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Estado</p>
              <span className="badge bg-success badge-estado">{usuario?.estado}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tarjeta-seccion mb-4">
        <div className="tarjeta-seccion__titulo">Información de perfil</div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-muted">Correo</span>
            <span className="fw-semibold">{persona.correo}</span>
          </li>
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-muted">Identificación</span>
            <span className="fw-semibold">{persona.identificacion}</span>
          </li>
        </ul>
      </div>

      <div className="tarjeta-seccion">
        <div className="tarjeta-seccion__titulo">Sesión activa</div>
        <div className="p-3">
          <small className="text-muted d-block mb-2">Token de acceso</small>
          <code className="token-caja">{token}</code>
        </div>
      </div>
    </div>
  );
};
