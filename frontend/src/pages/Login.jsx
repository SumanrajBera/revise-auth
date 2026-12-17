import { NavLink } from "react-router";


function Login() {

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h1>Welcome back</h1>
          <p>Sign in to your account to continue</p>
        </div>

        <form>
          <div className="form-group">
            <label>Username or Email</label>
            <input
              type="email"
              placeholder="johnDoe or you@example.com"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit">Sign in</button>
        </form>

        <p className="signup-text">
          Don't have an account? <NavLink to="/register">Sign up</NavLink>
        </p>
      </div>
    </main>
  );
}

export default Login;
