import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Register() {
  const { user, register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Registering also logs the user in, so send them home with a success message.
  if (user) {
    return <Navigate to="/" replace state={{ message: 'Account created. You are logged in.' }} />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register({ name, email, password });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <section className="scene" aria-label="Registration">
      <div className="tile-grid" aria-hidden="true"></div>

      <div className="auth-card">
        <div className="content">
          <h2>Sign Up</h2>
          <form className="form" onSubmit={handleSubmit}>
            <div className="inputBox">
              <input type="text" required minLength="2" maxLength="50" autoComplete="name" placeholder=" "
                     value={name} onChange={(event) => setName(event.target.value)} />
              <i>Full Name</i>
            </div>
            <div className="inputBox">
              <input type="email" required autoComplete="email" placeholder=" "
                     value={email} onChange={(event) => setEmail(event.target.value)} />
              <i>Email</i>
            </div>
            <div className="inputBox">
              <input type="password" required minLength="8" maxLength="72" autoComplete="new-password" placeholder=" "
                     value={password} onChange={(event) => setPassword(event.target.value)} />
              <i>Password (8+ characters)</i>
            </div>
            <div className="links">
              <span>Already have an account?</span>
              <Link to="/login">Sign In</Link>
            </div>
            <div className="inputBox">
              <input type="submit" value={busy ? 'Creating account...' : 'Create Account'} disabled={busy} />
            </div>
          </form>
          <p className="notice error" role="alert">{error}</p>
        </div>
      </div>
    </section>
  );
}

export default Register;
