import { useState } from 'react';
import { Link } from 'react-router-dom';
import { recuperarPasswordService } from '../../services/authService';
import { cerrarAlerta, esCorreoValido, mostrarCargando, mostrarError, mostrarExito } from '../../utils/alertas';

export const RecuperarPage = () => {
  const [correo, setCorreo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const correoLimpio = correo.trim();

    if (!correoLimpio) {
      return mostrarError('Debe ingresar el correo electrónico.');
    }

    if (!esCorreoValido(correoLimpio)) {
      return mostrarError('El correo electrónico no tiene un formato válido.');
    }

    setLoading(true);
    mostrarCargando('Enviando correo...');

    try {
      const resp = await recuperarPasswordService(correoLimpio);
      cerrarAlerta();
      await mostrarExito('Correo enviado', resp.mensaje);
      setCorreo('');
    } catch (err) {
      cerrarAlerta();
      mostrarError(err.response?.data?.error || 'No fue posible recuperar la contraseña.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <h4>Recuperar Contraseña</h4>
        <small className="opacity-75">Te enviaremos una contraseña temporal</small>
      </div>

      <div className="auth-card__body">
        <p className="text-muted small mb-4">
          Ingresa el correo electrónico con el que te registraste.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label className="form-label fw-semibold">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="Ej. tu@correo.com"
              autoComplete="email"
            />
          </div>

          <button type="submit" className="btn btn-sena w-100" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar contraseña temporal'}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        <Link to="/login">Volver al inicio de sesión</Link>
      </div>
    </div>
  );
};
