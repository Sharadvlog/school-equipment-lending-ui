import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { EquipmentProvider } from "./context/EquipmentContext";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import SignupPage from "./pages/SignupPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import { RequestsProvider } from "./context/RequestsContext";
import RequestsPage from "./pages/RequestsPage";
import EquipmentManagementPage from "./pages/EquipmentManagementPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <EquipmentProvider>
          <RequestsProvider>
            <Navbar />
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              {}
              <Route
                path="/"
                element={
                  <PrivateRoute roles={["Student", "Teacher", "Staff", "Admin"]}>
                    <Dashboard />
                  </PrivateRoute>
                }
              />

              {}
              <Route
                path="/requests"
                element={
                  <PrivateRoute roles={["Student", "Teacher", "Staff", "Admin"]}>
                    <RequestsPage />
                  </PrivateRoute>
                }
              />

              {}
              <Route
                path="/admin"
                element={
                  <PrivateRoute roles={["Admin"]}>
                    {}
                  </PrivateRoute>
                }
              />


              <Route
                path="/manage-equipment"
                element={
                  <PrivateRoute roles={["Admin"]}>
                    <EquipmentManagementPage />
                  </PrivateRoute>
                }
              />


              {/* Staff + Admin route */}
              <Route
                path="/requests"
                element={
                  <PrivateRoute roles={["Staff", "Admin"]}>
                    {/* <RequestsPage /> */}
                  </PrivateRoute>
                }
              />

              {/* Unauthorized fallback */}
              <Route path="/unauthorized" element={<UnauthorizedPage />} />
            </Routes>
          </RequestsProvider>
        </EquipmentProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
