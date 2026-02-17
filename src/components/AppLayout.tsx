import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { HeaderAdmin } from "./HeaderAdmin";
import { useAuth } from "../hooks/auth";

export function AppLayout() {
  const { session } = useAuth();

  function AppHeader() {
    if (session?.user.role === "admin") {
      return <HeaderAdmin />;
    } else {
      return <Header />;
    }
  }

  return (
    <div className="w-screen h-screen bg-gray-50">
      <div className="container max-w-7xl mx-auto py-8 px-4">
        <AppHeader />
        <Outlet />
      </div>
    </div>
  );
}
