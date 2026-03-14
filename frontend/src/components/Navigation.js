import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h1>🏢 HRMS Lite</h1>
      </div>
      <div className="nav-links">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
          Dashboard
        </NavLink>
        <NavLink to="/employees" className={({ isActive }) => isActive ? 'active' : ''}>
          Employees
        </NavLink>
        <NavLink to="/attendance" className={({ isActive }) => isActive ? 'active' : ''}>
          Attendance
        </NavLink>
      </div>
    </nav>
  );
};

export default Navigation;