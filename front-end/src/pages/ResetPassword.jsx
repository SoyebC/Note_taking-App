import { useState } from "react";
import BACKEND_URL from "../api/Url.js";
import { useLocation, useNavigate } from "react-router-dom";
import React from "react";

export default function ResetPassword() {
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Safe access (prevents crash on refresh)
  const email = location.state?.email;

  if (!email) {
    navigate("/forgot-password");
    return null;
  }

  const reset = async () => {
    setError("");

    // ✅ Validation
    if (!otp || !password) {
      setError("OTP and new password are required");
      return;
    }

    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      await BACKEND_URL.post("/auth/reset-password", {
        email,
        otp,
        newPassword: password,
      });

      navigate("/login");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-2">
          Reset Password
        </h2>

        <p className="text-sm text-gray-500 text-center mb-6">
          Enter the OTP and set a new password
        </p>

        {/* Error */}
        {error && (
          <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
            {error}
          </p>
        )}

        {/* OTP */}
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter OTP"
          className="w-full text-center tracking-widest text-lg mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setOtp(e.target.value)}
        />

        {/* New Password */}
        <input
          type="password"
          placeholder="New Password"
          className="w-full mb-6 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={reset}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>

        {/* Back to Login */}
        <p className="text-sm text-gray-500 text-center mt-4">
          Remembered your password?{" "}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
