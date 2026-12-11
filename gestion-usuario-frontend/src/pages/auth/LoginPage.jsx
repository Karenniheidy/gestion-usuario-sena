import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginService } from '../../services/authService';
import { useAuth } from '../../context/useAuth';
import { cerrarAlerta, mostrarCargando, mostrarError, mostrarExito } from '../../utils/alertas';

export const LoginPage = () => {
  const [credenciales, setCredenciales] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredenciales({
      ...credenciales,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!credenciales.username.trim() || !credenciales.password) {
      return mostrarError('Debe ingresar el usuario y la contraseña.');
    }

    setLoading(true);
    mostrarCargando('Validando credenciales...');

    try {
      const { tokenAcceso, usuario } = await loginService({
        username: credenciales.username.trim(),
        password: credenciales.password,
      });

      iniciarSesion(tokenAcceso, usuario);
      cerrarAlerta();

      await mostrarExito('Bienvenido', `Hola, ${usuario.persona.nombres}`);

      // Redirección según el tipo de usuario
      navigate(usuario.tipo === 'Instructor' ? '/instructor' : '/aprendiz', { replace: true });
    } catch (err) {
      cerrarAlerta();
      mostrarError(err.response?.data?.error || 'Credenciales inválidas o error de conexión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <h4>Iniciar Sesión</h4>
        <small className="opacity-75">Ingresa con tu usuario institucional</small>
      </div>

      <div className="auth-card__body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label fw-semibold">Usuario</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={credenciales.username}
              onChange={handleChange}
              placeholder="Ej. cmcuellar"
              autoComplete="username"
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Contraseña</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={credenciales.password}
              onChange={handleChange}
              placeholder="Tu contraseña"
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn btn-sena w-100" disabled={loading}>
            {loading ? 'Verificando...' : 'Ingresar'}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        <p className="mb-2">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
        <p className="mb-2">
          <Link to="/recuperar-password">¿Olvidaste tu contraseña?</Link>
        </p>
        <p className="mb-0">
          <Link to="/consulta-usuario">Consultar si un usuario es Aprendiz o Instructor</Link>
        </p>
      </div>
    </div>
  );
};
