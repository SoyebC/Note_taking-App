import React from "react";
import { Routes, Route } from "react-router-dom";

import Nav from "./components/Nav";
import Foot from "./components/Foot";
import Home from "./pages/Home";
import CreateNote from "./pages/CreateNote";

// 🔐 AUTH IMPORTS
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <div className="flex flex-col min-h-screen bg-gray-100">
        {/* Navbar */}
        <Nav />

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            {/* 🔓 PUBLIC ROUTES */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* 🔒 PROTECTED ROUTES */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/create"
              element={
                <ProtectedRoute>
                  <CreateNote />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {/* Footer */}
        <Foot />
      </div>
    </AuthProvider>
  );
}

export default App;
