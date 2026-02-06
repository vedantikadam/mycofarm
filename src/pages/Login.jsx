import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Login successful! 🎉");
      navigate("/");
      window.location.reload();
    }
  };

  const handleSignUp = async () => {
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Account created successfully! 🎉");
      setIsSignUp(false);
    }
  };

  return (
    <div className="container container-sm">
      <div className="page-header">
        <h1 className="page-title">
          {isSignUp ? "🌱 Create Account" : "👋 Welcome Back"}
        </h1>
        <p className="page-subtitle">
          {isSignUp
            ? "Join MycoFarm to start ordering fresh mushrooms"
            : "Sign in to your MycoFarm account"}
        </p>
      </div>

      <div className="card" style={{ maxWidth: "500px", margin: "0 auto" }}>
        <div className="card-body">
          <div className="form-group">
            <label className="form-label">📧 Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">🔒 Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            {isSignUp && (
              <p style={{ fontSize: "0.875rem", color: "var(--gray-600)", marginTop: "var(--space-sm)" }}>
                Password must be at least 6 characters
              </p>
            )}
          </div>

          <button
            className="btn btn-primary w-full btn-large"
            onClick={isSignUp ? handleSignUp : handleLogin}
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isSignUp
              ? "🎉 Create Account"
              : "🚀 Sign In"}
          </button>

          <div style={{ textAlign: "center", marginTop: "var(--space-xl)" }}>
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              style={{
                background: "none",
                border: "none",
                color: "var(--primary)",
                cursor: "pointer",
                textDecoration: "underline",
                fontSize: "0.95rem",
                fontWeight: "600",
                fontFamily: "var(--font-secondary)",
              }}
            >
              {isSignUp
                ? "Already have an account? Sign in"
                : "Don't have an account? Sign up"}
            </button>
          </div>
        </div>
      </div>

      <div className="alert alert-info" style={{ maxWidth: "500px", margin: "var(--space-2xl) auto 0" }}>
        <div>
          <strong>🔐 Demo Credentials:</strong>
          <br />
          Use any email and password (minimum 6 characters) to test the app
        </div>
      </div>
    </div>
  );
}
