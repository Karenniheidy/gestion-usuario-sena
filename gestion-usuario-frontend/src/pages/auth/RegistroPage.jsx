import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registrarUsuarioService } from '../../services/authService';
import { cerrarAlerta, esCorreoValido, mostrarCargando, mostrarError, mostrarExito } from '../../utils/alertas';

const FORMULARIO_VACIO = {
  identificacion: '',
  nombres: '',
  apellidos: '',
  correo: '',
  username: '',
  tipo: '',
};

export const RegisterPage = () => {
  const [formData, setFormData] = useState(FORMULARIO_VACIO);
  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoto(file);
      setPreview(URL.createObjectURL(file));
    } else {
      setFoto(null);
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const datos = {
      ...formData,
      identificacion: formData.identificacion.trim(),
      nombres: formData.nombres.trim(),
      apellidos: formData.apellidos.trim(),
      correo: formData.correo.trim(),
      username: formData.username.trim(),
    };

    if (Object.values(datos).some((valor) => !valor)) {
      return mostrarError('Todos los campos marcados con * son obligatorios.');
    }

    if (!esCorreoValido(datos.correo)) {
      return mostrarError('El correo electrónico no tiene un formato válido.');
    }

    setLoading(true);
    mostrarCargando('Registrando usuario...');

    try {
      const resp = await registrarUsuarioService(datos, foto);
      cerrarAlerta();
      await mostrarExito(
        'Usuario registrado',
        resp.mensaje || 'Revisa tu correo para obtener tu contraseña temporal.'
      );
      setFormData(FORMULARIO_VACIO);
      setFoto(null);
      setPreview(null);
    } catch (err) {
      cerrarAlerta();
      mostrarError(err.response?.data?.error || 'Error al registrar el usuario.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <h4>Registro de Usuario</h4>
        <small className="opacity-75">Completa tus datos para crear tu cuenta</small>
      </div>

      <div className="auth-card__body">
        <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Identificación *</label>
                  <input
                    type="text"
                    name="identificacion"
                    className="form-control"
                    value={formData.identificacion}
                    onChange={handleChange}
                    placeholder='Ej. 1061222222'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Tipo de Usuario *</label>
                  <select
                    name="tipo"
                    className="form-select"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccione Opción</option>
                    <option value="Aprendiz">Aprendiz</option>
                    <option value="Instructor">Instructor</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Nombres *</label>
                  <input
                    type="text"
                    name="nombres"
                    className="form-control"
                    value={formData.nombres}
                    onChange={handleChange}
                     placeholder='Ej. Tus nombres'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Apellidos *</label>
                  <input
                    type="text"
                    name="apellidos"
                    className="form-control"
                    value={formData.apellidos}
                    onChange={handleChange}
                     placeholder='Ej. Tus Apellidos'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Correo Electrónico *</label>
                  <input
                    type="email"
                    name="correo"
                    className="form-control"
                    value={formData.correo}
                    onChange={handleChange}
                     placeholder='Ej. tu@correo.com'
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Nombre de Usuario (Username) *</label>
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    value={formData.username}
                    onChange={handleChange}
                     placeholder='Ej. Tú usuario'
                    required
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Foto de Perfil (Opcional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={handleFileChange}
                  />
                  {preview && (
                    <div className="mt-2 text-center">
                      <img
                        src={preview}
                        alt="Vista previa"
                        className="rounded-circle border object-fit-cover"
                        width="80"
                        height="80"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="alert alert-success border-0 small mt-3 mb-4">
                <i className="bi bi-envelope-at me-2"></i>
                Tu contraseña temporal será generada automáticamente y enviada a tu correo electrónico.
              </div>

              <button type="submit" className="btn btn-sena w-100" disabled={loading}>
                {loading ? 'Registrando...' : 'Crear Cuenta'}
              </button>
            </form>
      </div>

      <div className="auth-card__footer">
        ¿Ya tienes credenciales? <Link to="/login">Inicia sesión aquí</Link>
      </div>
    </div>
  );
};