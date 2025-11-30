import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

import { 
  ListaSintomas, 
  CrearEditarSintoma 
} from "./pages/Sintomas";

import ListaReglas from "./pages/Reglas/ListaReglas";
import CrearRegla from "./pages/Reglas/CrearRegla";
import EditarRegla from "./pages/Reglas/EditarRegla";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        {/* Protected */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
        {/* 👇 Todas estas son rutas internas del dashboard */}
        <Route index element={<Dashboard />} />
        {/* Síntomas */}
        <Route path="sintomas" element={<ListaSintomas />} />
        <Route path="sintomas/crear" element={<CrearEditarSintoma />} />
        <Route path="sintomas/editar/:id" element={<CrearEditarSintoma />} />
        
        </Route>
        <Route
          path="reglas"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ListaReglas />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="reglas/crear"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <CrearRegla />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="reglas/editar/:id"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EditarRegla />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
