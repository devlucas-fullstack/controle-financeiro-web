import { Routes, Route, useLocation } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { Dashboard } from "../pages/Dashboard";
import { CreateTransaction } from "../pages/CreateTransaction";

export function DashboardRoutes() {
  const location = useLocation();

  const state = location.state as { backgroundLocation?: Location };

  return (
    <>
      <Routes location={state?.backgroundLocation || location}>
        <Route path="/" element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateTransaction />} />
        </Route>
      </Routes>

      {state?.backgroundLocation && (
        <Routes>
          <Route path="/create" element={<CreateTransaction />} />
        </Routes>
      )}
    </>
  );
}
