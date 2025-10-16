import { Navigate } from "react-router-dom";
import { useSession } from "@agents/session";
import { LoadingSpinner } from "./ui/LoadingSpinner";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { state } = useSession();

  if (state.status === "loading") {
    return (
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "400px"
      }}>
        <LoadingSpinner />
      </div>
    );
  }

  if (state.status === "unauthenticated") {
    return <Navigate to="/auth/login" replace />;
  }

  return <>{children}</>;
};
