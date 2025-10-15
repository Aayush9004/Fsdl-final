import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SignInPage.css';

const SignInPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for sign-in logic
    console.log('Sign in attempt:', { email, password });
    // You can add navigation logic here after successful sign-in
  };

  return (
    <div className="signin-page">
      <div className="signin-container">
        <div className="signin-header">
          <div className="logo-section">
            <h1>Travel Buddy</h1>
            <p>Your Journey Begins Here</p>
          </div>
          <h2>Welcome Back</h2>
          <p>Sign in to continue your adventure</p>
        </div>

        <form className="signin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <i className="fas fa-envelope input-icon"></i>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <i className="fas fa-lock input-icon"></i>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="signin-submit-btn">
            <span>Sign In</span>
            <i className="fas fa-arrow-right"></i>
          </button>
        </form>

        <div className="signin-footer">
          <div className="divider">
            <span>or</span>
          </div>

          <div className="social-signin">
            <button className="social-btn google-btn">
              <i className="fab fa-google"></i>
              Continue with Google
            </button>
            <button className="social-btn facebook-btn">
              <i className="fab fa-facebook-f"></i>
              Continue with Facebook
            </button>
          </div>

          <p className="signup-link">
            Don't have an account?
            <Link to="/signup"> Create one now</Link>
          </p>
        </div>
      </div>

      <div className="signin-bg-elements">
        <div className="floating-element elem-1">✈️</div>
        <div className="floating-element elem-2">🌍</div>
        <div className="floating-element elem-3">🏖️</div>
        <div className="floating-element elem-4">🏔️</div>
      </div>
    </div>
  );
};

export default SignInPage;
