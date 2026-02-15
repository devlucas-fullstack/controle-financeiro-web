import { Routes, Route } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { DashboardAdmin } from "../pages/DashboardAdmin";

export function DashboardAdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<DashboardAdmin />} />
      </Route>
    </Routes>
  );
}
