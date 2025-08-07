import React, { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Enhanced authentication function to check both databases
  const authenticateUser = async (email, password) => {
    try {
      // Check monitoring database first
      const monitoringResponse = await fetch("/api/auth/monitoring", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (monitoringResponse.ok) {
        const monitoringData = await monitoringResponse.json();

        // If found in monitoring, also verify in auth database
        const authResponse = await fetch("/api/auth/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        if (authResponse.ok) {
          const authData = await authResponse.json();

          return {
            success: true,
            user: {
              ...monitoringData.user,
              authData: authData.user,
            },
            databases: ["monitoring", "auth"],
          };
        } else {
          // User exists in monitoring but not in auth - might need sync
          console.warn("User found in monitoring but not in auth database");
          return {
            success: true,
            user: monitoringData.user,
            databases: ["monitoring"],
            warning: "User not synchronized with auth database",
          };
        }
      } else {
        // Check auth database as fallback
        const authResponse = await fetch("/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        if (authResponse.ok) {
          const authData = await authResponse.json();
          return {
            success: true,
            user: authData.user,
            databases: ["auth"],
            warning: "User not found in monitoring database",
          };
        }
      }

      return { success: false, message: "Invalid credentials" };
    } catch (error) {
      console.error("Authentication error:", error);
      return { success: false, message: "Authentication service unavailable" };
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError("");

    try {
      if (!formData.email || !formData.password) {
        throw new Error("Please fill in all fields");
      }

      // Use the enhanced authentication function
      const authResult = await authenticateUser(
        formData.email,
        formData.password
      );

      if (authResult.success) {
        console.log("Login successful:", {
          user: authResult.user,
          databases: authResult.databases,
          timestamp: new Date().toISOString(),
        });

        // Show warning if user is not synchronized
        if (authResult.warning) {
          console.warn(authResult.warning);
        }

        // Store user data for session management
        sessionStorage.setItem("user", JSON.stringify(authResult.user));
        sessionStorage.setItem(
          "authDatabases",
          JSON.stringify(authResult.databases)
        );

        // Redirect to dashboard
        window.location.href = "/dashboard";
      } else {
        throw new Error(authResult.message || "Login failed");
      }
    } catch (err) {
      setError(err.message || "Login failed. Please check your credentials.");
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const handleForgotPassword = () => {
    console.log("Forgot password clicked");
    // Navigate to forgot password page
    // Example: navigate('/forgot-password');
  };

  const handleRegister = () => {
    console.log("Navigate to register");
    // Navigate to register page
    // Example: navigate('/register');
  };

  return (
    <section className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-layout">
            {/* Left Side - Login Form */}
            <div className="form-section">
              <div className="form-container">
                {/* Logo and Header */}
                <div className="header-section">
                  <div className="logo-container">
                    <img src="/img/logo.png" alt="Logo" />
                  </div>
                  <h4 className="welcome-title">Welcome Back</h4>
                  <p className="team-subtitle">We are The Lotus Team</p>
                </div>

                {/* Login Form */}
                <div className="form-content">
                  <p className="form-description">
                    Please login to your account
                  </p>

                  {error && <div className="error-message">{error}</div>}

                  <div className="form-fields">
                    <div className="input-group">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder=" "
                        required
                        autoComplete="email"
                      />
                      <label>Email address</label>
                    </div>

                    <div className="input-group">
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder=" "
                        required
                        autoComplete="current-password"
                      />
                      <label>Password</label>
                    </div>
                  </div>

                  <div className="button-section">
                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="login-button"
                      type="button"
                    >
                      {isLoading ? (
                        <div className="loading-content">
                          <div className="loading-spinner"></div>
                          Signing in...
                        </div>
                      ) : (
                        "Sign in"
                      )}
                    </button>

                    <button
                      className="forgot-password"
                      onClick={handleForgotPassword}
                      type="button"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="register-section">
                    <span className="register-text">
                      Don't have an account?
                    </span>
                    <button
                      className="register-button"
                      onClick={handleRegister}
                      type="button"
                    >
                      Register
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Info Panel */}
            <div className="info-section">
              <div className="info-content">
                <h4 className="info-title">We are more than just a company</h4>
                <p className="info-description">
                  Experience seamless monitoring and analytics with our advanced
                  platform. Our system provides real-time insights and
                  comprehensive data management to help you make informed
                  decisions. Join thousands of users who trust our monitoring
                  database to keep their operations running smoothly.
                </p>

                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-value">99.9%</div>
                    <div className="stat-label">Uptime</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">24/7</div>
                    <div className="stat-label">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
