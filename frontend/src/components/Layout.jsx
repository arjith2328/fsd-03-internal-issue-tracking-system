import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <div className="brand">
            <span className="brand-dot" />
            <span>FSD-03 Issue Tracker</span>
          </div>
          <nav className="nav-links">
            {isAdmin ? (
              <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
                Admin Console
              </NavLink>
            ) : (
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                Dashboard
              </NavLink>
            )}
            <NavLink to="/issues" className={({ isActive }) => (isActive ? 'active' : '')}>
              {isAdmin ? 'All Issues' : 'My Issues'}
            </NavLink>
            <NavLink to="/issues/new" className={({ isActive }) => (isActive ? 'active' : '')}>
              Report Issue
            </NavLink>
          </nav>
        </div>

        <div className="topbar-right">
          <div className="user-pill">
            <span className="user-name">{user?.fullName}</span>
            <span className={`role-tag role-${user?.role?.toLowerCase()}`}>{user?.role}</span>
          </div>
          <button className="btn btn-outline btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
