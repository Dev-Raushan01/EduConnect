
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  GraduationCap,
  Mail,
  Lock,
  KeyRound,
  ArrowLeft,
} from "lucide-react";

function ForgotPassword() {
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/password/send-otp",
        { email }
      );

      setMessage(response.data.message);
      setStep(2);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/password/verify-otp",
        { email, otp }
      );

      setResetToken(response.data.resetToken);
      setMessage(response.data.message);
      setStep(3);
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/password/reset-password",
        {
          resetToken,
          newPassword,
          confirmPassword,
        }
      );

      setMessage(response.data.message);
      setStep(4);
    } catch (err) {
      setError(
        err.response?.data?.message || "Password reset failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          <GraduationCap size={32} />
          <span>EduConnect</span>
        </Link>

        <h1>
          {step === 1 && "Forgot Password?"}
          {step === 2 && "Verify OTP"}
          {step === 3 && "Reset Password"}
          {step === 4 && "Password Updated!"}
        </h1>

        <p className="auth-subtitle">
          {step === 1 && "Enter your registered email address."}
          {step === 2 && "Enter the OTP sent to your email."}
          {step === 3 && "Create your new password."}
          {step === 4 && "Your password has been changed successfully."}
        </p>

        {message && (
          <p style={{ color: "green", marginBottom: "15px" }}>
            {message}
          </p>
        )}

        {error && (
          <p style={{ color: "red", marginBottom: "15px" }}>
            {error}
          </p>
        )}

        {step === 1 && (
          <form onSubmit={sendOTP}>
            <label>Email Address</label>

            <div className="auth-input">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button className="auth-submit" disabled={loading}>
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={verifyOTP}>
            <label>Enter OTP</label>

            <div className="auth-input">
              <KeyRound size={19} />
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                pattern="[0-9]{6}"
                required
              />
            </div>

            <button className="auth-submit" disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword}>
            <label>New Password</label>

            <div className="auth-input">
              <Lock size={19} />
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <label>Confirm Password</label>

            <div className="auth-input">
              <Lock size={19} />
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <button className="auth-submit" disabled={loading}>
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </form>
        )}

        {step === 4 && (
          <Link
            to="/login"
            className="auth-submit"
            style={{
              display: "block",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            Go to Login
          </Link>
        )}

        {step !== 4 && (
          <p className="auth-switch">
            <Link to="/login">
              <ArrowLeft size={15} style={{ verticalAlign: "middle" }} />
              {" "}Back to Login
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
