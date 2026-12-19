import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Once logged in (or if already logged in), go back to where the user came from.
  if (user) return <Navigate to={from} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login({ email, password });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <section className="scene" aria-label="Login">
      <div className="tile-grid" aria-hidden="true"></div>

      <div className="auth-card">
        <div className="content">
          <h2>Sign In</h2>
          {location.state?.from && (
            <p className="notice" role="status">Please log in to continue.</p>
          )}
          <form className="form" onSubmit={handleSubmit}>
            <div className="inputBox">
              <input type="email" required autoComplete="email" placeholder=" "
                     value={email} onChange={(event) => setEmail(event.target.value)} />
              <i>Email</i>
            </div>
            <div className="inputBox">
              <input type="password" required autoComplete="current-password" placeholder=" "
                     value={password} onChange={(event) => setPassword(event.target.value)} />
              <i>Password</i>
            </div>
            <div className="links">
              <span>Don't have an account?</span>
              <Link to="/register">Sign Up</Link>
            </div>
            <div className="inputBox">
              <input type="submit" value={busy ? 'Signing in...' : 'Login'} disabled={busy} />
            </div>
          </form>
          <p className="notice error" role="alert">{error}</p>
        </div>
      </div>
    </section>
  );
}

export default Login;
