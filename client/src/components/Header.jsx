import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import './Header.css';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState('');

  async function handleLogout() {
    setLogoutError('');
    try {
      await logout();
      navigate('/');
    } catch (error) {
      setLogoutError(error.message);
    }
  }

  return (
    <header className="site-header">
      <NavLink to="/" className="site-logo">Fitness App</NavLink>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/calculator">Calculator</NavLink>
        <NavLink to="/about">About</NavLink>
        {user ? (
          <>
            <NavLink to="/exercises/new">Add exercise</NavLink>
            <span className="site-user">Hi, {user.name}</span>
            <button type="button" className="site-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
      {logoutError && <p className="site-error" role="alert">{logoutError}</p>}
    </header>
  );
}

export default Header;
