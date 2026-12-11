import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GeneralLayout } from '../layouts/GeneralLayout';
import { AprendizLayout } from '../layouts/AprendizLayout';
import { InstructorLayout } from '../layouts/InstructorLayout';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegistroPage';
import { RecuperarPage } from '../pages/auth/RecuperarPage';
import { ConsultaPage } from '../pages/auth/ConsultaPage';
import { AprendizDashboard } from '../pages/aprendiz/AprendizDashboard';
import { InstructorDashboard } from '../pages/instructor/InstructorDashboard';
import { RutaProtegida } from './RutaProtegida';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas con GeneralLayout */}
        <Route element={<GeneralLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
          <Route path="/recuperar-password" element={<RecuperarPage />} />
          <Route path="/consulta-usuario" element={<ConsultaPage />} />
        </Route>

        {/* Rutas para Aprendiz */}
        <Route
          path="/aprendiz"
          element={
            <RutaProtegida tipoPermitido="Aprendiz">
              <AprendizLayout />
            </RutaProtegida>
          }
        >
          <Route index element={<AprendizDashboard />} />
        </Route>

        {/* Rutas para Instructor */}
        <Route
          path="/instructor"
          element={
            <RutaProtegida tipoPermitido="Instructor">
              <InstructorLayout />
            </RutaProtegida>
          }
        >
          <Route index element={<InstructorDashboard />} />
        </Route>

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
