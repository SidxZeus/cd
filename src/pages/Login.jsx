
import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithPhoneNumber,
  RecaptchaVerifier
} from "firebase/auth";

import { auth, googleProvider } from "../firebase/firebase";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [confirmationResult, setConfirmationResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const recaptchaVerifier = useRef(null);

  useEffect(() => {
    return () => {
      recaptchaVerifier.current?.clear();
      recaptchaVerifier.current = null;
    };
  }, []);

  // Email login
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Send OTP
  const handleSendOTP = async () => {
    setError("");

    if (!phone.startsWith("+") || phone.length < 10) {
      setError("Enter your phone number with country code, e.g. +919876543210");
      return;
    }

    setLoading(true);

    try {
      if (!recaptchaVerifier.current) {
        recaptchaVerifier.current = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          {
            size: "normal"
          }
        );
      }

      const result = await signInWithPhoneNumber(
        auth,
        phone,
        recaptchaVerifier.current
      );

      setConfirmationResult(result);
      setError("");
      alert("OTP sent successfully!");
    } catch (err) {
      setError(err.message);

      recaptchaVerifier.current?.clear();
      recaptchaVerifier.current = null;
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await confirmationResult.confirm(otp);
      navigate("/");
    } catch (err) {
      setError("Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>Welcome Back</h1>
        <p className="login-subtitle">Login to your account</p>

        {error && <p className="login-error">{error}</p>}

        {/* Email Login */}
        <form onSubmit={handleEmailLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Login with Email"}
          </button>
        </form>

        <div className="login-divider"><span>OR</span></div>

        {/* Google Login */}
        <button
          type="button"
          className="google-btn"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
          />
          Continue with Google
        </button>

        <div className="login-divider"><span>OR</span></div>

        {/* Phone Login */}
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="+919876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={!!confirmationResult}
          />
          <small className="phone-hint">
            Include your country code, for example +91 for India.
          </small>
        </div>

        {!confirmationResult ? (
          <button
            type="button"
            className="login-btn"
            onClick={handleSendOTP}
            disabled={loading || !phone}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        ) : (
          <form onSubmit={handleVerifyOTP}>
            <div className="form-group otp-group">
              <label>Enter OTP</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength="6"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, ""))
                }
                required
              />
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading || otp.length !== 6}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              className="resend-btn"
              onClick={() => {
                setConfirmationResult(null);
                setOtp("");
                setError("");
                recaptchaVerifier.current?.clear();
                recaptchaVerifier.current = null;
              }}
            >
              Change phone number
            </button>
          </form>
        )}

        {/* Firebase reCAPTCHA */}
        <div id="recaptcha-container"></div>

        <p className="signup-text">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
