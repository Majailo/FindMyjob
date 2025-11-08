import { Navigate } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";

function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, loading } = useAuth();

  console.log(
    " Entrée dans ProtectedRoute avec user et loading : ",
    user,
    loading
  );

  // Attendre que la vérification soit terminée
  if (loading) {
    return <div>Chargement...</div>;
  }

  if (!user) {
    alert("Vous devez être connecté pour accéder à cette page");
    return <Navigate to="/" replace />;
  }

  // role admin requis
  if (requireAdmin && user.role !== "admin") {
    alert("Accès refusé : droits administrateur requis");
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
