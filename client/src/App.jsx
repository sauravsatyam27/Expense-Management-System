import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./Home";
import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedLayout from "./ProtectedLayout";

function App() {
  return (
    <Routes>

      {/* Public
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      */}

      {/* Protected Wrapper */}
      <Route element={<ProtectedRoute><ProtectedLayout /></ProtectedRoute>}>

        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />

    </Routes>
  );
}

export default App;
