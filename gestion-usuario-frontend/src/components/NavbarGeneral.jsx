import { Link } from 'react-router-dom';
import logoSena from '../assets/logoSena.png';

export const NavbarGeneral = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-sena shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/login">
          <img src={logoSena} alt="Logo SENA" width="36" height="36" />
          <span className="fw-bold">Plataforma Académica</span>
        </Link>

        <div className="ms-auto d-flex gap-2">
          <Link to="/login" className="btn btn-outline-light btn-sm rounded-pill px-3">
            Iniciar Sesión
          </Link>
          <Link to="/registro" className="btn btn-light btn-sm rounded-pill px-3 fw-semibold">
            Registrarse
          </Link>
        </div>
      </div>
    </nav>
  );
};
