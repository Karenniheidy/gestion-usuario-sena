import { Outlet } from 'react-router-dom';
import { NavbarGeneral } from '../components/NavbarGeneral';
import campusSena from '../assets/campusSena.jpg';

export const GeneralLayout = () => {
  return (
    <div className="auth-shell">
      <NavbarGeneral />

      <main className="auth-main container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6 d-none d-lg-block">
            <figure className="auth-hero mb-0">
              <img
                src={campusSena}
                alt="Ambiente de formación técnica y tecnológica SENA con instructores y aprendices"
                referrerPolicy="no-referrer"
              />
              <figcaption className="auth-hero__texto">
                <h2>Tu espacio de formación</h2>
                <p className="mb-0">
                  Regístrate o inicia sesión para acceder a tu espacio de trabajo
                  personalizado según tu rol institucional.
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="col-12 col-md-8 col-lg-5 offset-md-2 offset-lg-1">
            <Outlet />
          </div>
        </div>
      </main>

      <footer className="footer-sena text-center">
        <div className="container">
          <div>Centro de Teleinformática y Producción Industrial CTPI</div>
          <div>Tecnólogo en Análisis y Desarrollo de Software · 3312932</div>
          <div>&copy; {new Date().getFullYear()} Sistema de Gestión Académica</div>
        </div>
      </footer>
    </div>
  );
};
