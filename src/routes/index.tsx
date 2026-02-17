import { BrowserRouter } from "react-router-dom";
import { AuthRoutes } from "./AuthRoutes";
import { DashboardRoutes } from "./DashboardRoutes";
import { DashboardAdminRoutes } from "./DashboardAdminRoutes";
import { useAuth } from "../hooks/auth";

export function Routes() {
  const { session } = useAuth();

  function AppRoutes() {
    switch (session?.user.role) {
      case "admin":
        return <DashboardAdminRoutes />;
      case "user":
        return <DashboardRoutes />;
      default:
        return <AuthRoutes />;
    }
  }

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
