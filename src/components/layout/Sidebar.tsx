import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('⚠️ Warning: Really want to Logout?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} />
      
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-brand-icon">P</div>
            <h1>PLANOVA</h1>
          </div>
          <button className="sidebar-close" onClick={() => setIsOpen(false)}>✕</button>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" onClick={() => setIsOpen(false)}>
            <span className="nav-icon">📅</span> Month
          </NavLink>
          <NavLink to="/schedule" onClick={() => setIsOpen(false)}>
            <span className="nav-icon">📋</span> Schedule
          </NavLink>
          <NavLink to="/settings" onClick={() => setIsOpen(false)}>
            <span className="nav-icon">⚙️</span> Settings
          </NavLink>
          <hr className="sidebar-divider" />
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', background: 'none', color: '#dc2626', fontSize: '15px', fontWeight: '500', cursor: 'pointer', marginTop: 'auto', width: '100%', textAlign: 'left' }}>
            <span className="nav-icon">🚪</span> Logout
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>PLANOVA v1.0</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;