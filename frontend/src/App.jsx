import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext"; // ✅ import this
import RegisterPage from "./Pages/Registration";
import LoginPage from "./Pages/LoginPage"; // ✅ make sure this file exists
import TicketsList from "./Pages/TicketsList";
import TicketCreate from "./Pages/TicketCreate";
import TicketDetail from "./Pages/TicketDetail";
import PrivateRoute from "./components/PrivateRoute"; // ✅ ensure you have this too
import Dashboard from "./Pages/DashBoard";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route
            path="/tickets"
            element={
              <PrivateRoute>
                <TicketsList />
              </PrivateRoute>
            }
          />
          <Route
            path="/tickets/new"
            element={
              <PrivateRoute>
                <TicketCreate />
              </PrivateRoute>
            }
          />
          <Route
            path="/tickets/:id"
            element={
              <PrivateRoute>
                <TicketDetail />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
