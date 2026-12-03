import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./feature/landing/Landing";
import Login from "./feature/auth/Login";
import Registro from "./feature/auth/Registro";
import RecuperarContrasena from "./feature/auth/RecuperarContrasena";
import Principal from "./feature/main/Principal";
import RutaProtegida from "./shared/components/RutaProtegida";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/recuperar" element={<RecuperarContrasena />} />
      <Route
        path="/principal"
        element={
          <RutaProtegida rolesPermitidos={["admin", "usuario"]}>
            <Principal />
          </RutaProtegida>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
