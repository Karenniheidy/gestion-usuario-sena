import { useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { consultarTipoUsuarioService } from '../../services/authService';
import { cerrarAlerta, mostrarCargando, mostrarError } from '../../utils/alertas';

const OPCIONES_CRITERIO = [
  { valor: 'username', etiqueta: 'Por usuario', campo: 'Usuario (Username)', ejemplo: 'Ej. cmcuellar' },
  { valor: 'identificacion', etiqueta: 'Por identificación', campo: 'Identificación', ejemplo: 'Ej. 1061222222' },
];

export const ConsultaPage = () => {
  const [criterio, setCriterio] = useState('username');
  const [valor, setValor] = useState('');
  const [loading, setLoading] = useState(false);

  const opcionActual = OPCIONES_CRITERIO.find((op) => op.valor === criterio);

  const cambiarCriterio = (nuevo) => {
    setCriterio(nuevo);
    setValor('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const valorLimpio = valor.trim();

    if (!valorLimpio) {
      return mostrarError(`Debe ingresar el valor de ${opcionActual.campo.toLowerCase()} a consultar.`);
    }

    setLoading(true);
    mostrarCargando('Consultando...');

    try {
      const d = await consultarTipoUsuarioService({ criterio, valor: valorLimpio });
      cerrarAlerta();

      await Swal.fire({
        icon: 'info',
        title: `${d.nombres} ${d.apellidos}`,
        html: `<p>Usuario: <b>${d.username}</b></p>
               <p>Tipo: <b>${d.tipo}</b></p>
               <p>Estado: <b>${d.estado}</b></p>`,
        confirmButtonColor: '#007832',
      });
    } catch (err) {
      cerrarAlerta();
      mostrarError(err.response?.data?.error || 'No fue posible realizar la consulta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <h4>Consultar Tipo de Usuario</h4>
        <small className="opacity-75">Verifica si un usuario es Aprendiz o Instructor</small>
      </div>

      <div className="auth-card__body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="btn-group w-100 mb-4" role="group" aria-label="Criterio de búsqueda">
            {OPCIONES_CRITERIO.map((op) => (
              <button
                key={op.valor}
                type="button"
                className={`btn ${criterio === op.valor ? 'btn-sena' : 'btn-outline-secondary'}`}
                onClick={() => cambiarCriterio(op.valor)}
              >
                {op.etiqueta}
              </button>
            ))}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">{opcionActual.campo}</label>
            <input
              type="text"
              className="form-control"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder={opcionActual.ejemplo}
            />
          </div>

          <button type="submit" className="btn btn-sena w-100" disabled={loading}>
            {loading ? 'Consultando...' : 'Consultar'}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        <Link to="/login">Volver al inicio de sesión</Link>
      </div>
    </div>
  );
};
