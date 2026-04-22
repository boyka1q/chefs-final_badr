import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth-context';

// ✅ Req #1 — Separate component
// ✅ Req #5 — Toggle with useState
// ✅ Req #11 — Uses Context

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // ✅ Req #5
  const { user, logout } = useAuth();              // ✅ Req #11
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">👨‍🍳 Chefs &amp; Recipes</Link>

      {/* ✅ Req #5 — Toggle hamburger button */}
      <button className="navbar-toggle" onClick={() => setMenuOpen(prev => !prev)}>
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* ✅ Req #4 — Conditional: changes based on login state */}
      {menuOpen && (
        <div className="navbar-menu">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          {user ? (
            <>
              <Link to="/my-recipes" onClick={() => setMenuOpen(false)}>My Recipes</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setMenuOpen(false)}>Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
