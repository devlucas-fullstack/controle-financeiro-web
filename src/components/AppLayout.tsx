import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export function AppLayout() {
  return (
    <div className="w-screen h-screen bg-gray-50">
      <div className="container max-w-7xl mx-auto py-8 px-4">
        <Header />
        <Outlet />
      </div>
    </div>
  );
}
