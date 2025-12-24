import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../ui/Loader";

export default function ProtectedRoute({ children }) {
  const { loading, isAdmin } = useAuth();

  if (loading) return <Loader label="Verificando acceso…" />;

  if (!isAdmin) return <Navigate to="/login" replace />;

  return children;
}
