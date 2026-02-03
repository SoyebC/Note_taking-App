import { useState } from "react";
import BACKEND_URL from "../api/Url.js";
import { useLocation, useNavigate } from "react-router-dom";
import React from "react";

export default function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ SAFE email access (prevents crash on refresh)
  const email = location.state?.email;

  // If user refreshes page → redirect
  if (!email) {
    navigate("/register");
    return null;
  }

  const verify = async () => {
    setError("");

    // ✅ Validation
    if (!otp) {
      setError("OTP is required");
      return;
    }

    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    try {
      setLoading(true);

      await BACKEND_URL.post("/auth/verify-otp", {
        email,
        otp,
      });

      navigate("/login");

    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid or expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    try {
      await BACKEND_URL.post("/auth/resend-otp", { email });
      alert("OTP resent successfully");
    } catch {
      alert("Failed to resend OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-2">
          Verify OTP
        </h2>

        <p className="text-sm text-gray-500 text-center mb-6">
          Enter the 6-digit OTP sent to your email
        </p>

        {/* Error */}
        {error && (
          <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
            {error}
          </p>
        )}

        {/* OTP Input */}
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter OTP"
          className="w-full text-center tracking-widest text-lg mb-6 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setOtp(e.target.value)}
        />

        {/* Verify Button */}
        <button
          onClick={verify}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        {/* Resend OTP */}
        <p className="text-sm text-gray-500 text-center mt-4">
          Didn’t receive the OTP?{" "}
          <span
            onClick={resendOtp}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Resend
          </span>
        </p>
      </div>
    </div>
  );
}
