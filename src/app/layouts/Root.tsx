import { Outlet } from "react-router";
import { AuthProvider } from "../contexts/AuthContext";
import { DataProvider } from "../contexts/DataContext";
import { Toaster } from "sonner";

export default function Root() {
  return (
    <AuthProvider>
      <DataProvider>
        <div className="min-h-screen bg-white">
          <Outlet />
        </div>
        <Toaster position="top-right" />
      </DataProvider>
    </AuthProvider>
  );
}