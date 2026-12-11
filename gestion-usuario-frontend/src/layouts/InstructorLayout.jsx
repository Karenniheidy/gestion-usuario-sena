import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

const enlaces = [
  { ruta: '/instructor', icono: 'bi-speedometer2', texto: 'Dashboard', activo: true },
  { icono: 'bi-people-fill', texto: 'Gestión de fichas' },
  { icono: 'bi-clipboard-data', texto: 'Aprendices' },
];

export const InstructorLayout = () => {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const persona = usuario?.persona || {};

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-dark panel-navbar shadow-sm">
        <div className="container-fluid px-4">
          <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/instructor">
            <i className="bi bi-easel2-fill"></i>
            Portal Instructor
          </Link>

          <div className="d-flex align-items-center gap-3 text-white">
            {persona.foto ? (
              <img src={persona.foto} alt="Foto de perfil" className="avatar-panel" />
            ) : (
              <i className="bi bi-person-workspace fs-4"></i>
            )}
            <span className="small fw-semibold d-none d-md-inline">
              Prof. {persona.nombres} {persona.apellidos}
            </span>
            <button onClick={handleLogout} className="btn btn-outline-light btn-sm rounded-pill px-3">
              <i className="bi bi-box-arrow-right me-1"></i> Salir
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid flex-grow-1 p-0">
        <div className="row g-0 h-100">
          <aside className="col-md-3 col-lg-2 panel-sidebar p-3">
            <p className="panel-sidebar__titulo">Panel instructor</p>
            <ul className="list-unstyled d-flex flex-column gap-1 mb-0">
              {enlaces.map((enlace) =>
                enlace.activo ? (
                  <li key={enlace.texto}>
                    <NavLink to={enlace.ruta} end className="panel-link">
                      <i className={`bi ${enlace.icono}`}></i> {enlace.texto}
                    </NavLink>
                  </li>
                ) : (
                  <li key={enlace.texto}>
                    <span className="panel-link inactivo">
                      <i className={`bi ${enlace.icono}`}></i> {enlace.texto}
                    </span>
                  </li>
                )
              )}
            </ul>
          </aside>

          <main className="col-md-9 col-lg-10 panel-contenido p-4 p-lg-5">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
