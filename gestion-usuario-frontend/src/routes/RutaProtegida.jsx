import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

// Solo deja pasar a usuarios autenticados cuyo tipo coincida con el permitido
export const RutaProtegida = ({ tipoPermitido, children }) => {
  const { isAuthenticated, usuario } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (usuario?.tipo !== tipoPermitido) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
