import React from 'react'
import { NavLink } from 'react-router';

const Register = () => {
  return (
    <main className="signup-page">
      <div className="signup-card">
        <div className="signup-header">
          <h1>Create an account</h1>
          <p>Get started by creating your account</p>
        </div>

        <form>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Choose a username"
            />
          </div>

          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
            />
          </div>

          <button type="submit">
            Create account
          </button>
        </form>

        <p className="signup-text">
          Already have an account? <NavLink to="/">Sign in</NavLink>
        </p>
      </div>
    </main>
  );
}

export default Register