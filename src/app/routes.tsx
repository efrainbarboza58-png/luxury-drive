import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "./components/Layout";
import { LoginView } from "./views/LoginView";
import { RegisterView } from "./views/RegisterView";
import { ClientHomeView } from "./views/ClientHomeView";
import { AdminDashboardView } from "./views/AdminDashboardView";
import { useAppContext } from "./context/AppContext";

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAppContext();
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }
  return children;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: ClientHomeView,
      },
      {
        path: "login",
        Component: LoginView,
      },
      {
        path: "register",
        Component: RegisterView,
      },
      {
        path: "admin",
        element: (
          <AdminRoute>
            <AdminDashboardView />
          </AdminRoute>
        ),
      },
    ],
  },
]);
