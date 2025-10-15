import React, { useState } from 'react';
import './SignIn.css';

const SignIn = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for sign-in logic
    console.log('Sign in attempt:', { email, password });
    // Close modal after submission
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="signin-modal-overlay" onClick={onClose}>
      <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="signin-modal-header">
          <h2>Sign In</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form className="signin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="signin-submit-btn">
            Sign In
          </button>
        </form>
        <div className="signin-footer">
          <p>Don't have an account? <a href="#signup">Sign Up</a></p>
          <p><a href="#forgot">Forgot Password?</a></p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
