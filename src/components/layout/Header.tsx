import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  toggleSidebar: () => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const { selectedMonth, selectedYear, setSelectedMonth, setSelectedYear } = useApp();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [monthSearch, setMonthSearch] = useState('');
  const [yearSearch, setYearSearch] = useState('');
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  
  const monthRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const avatarLetter = user?.name?.charAt(0).toUpperCase() || '?';

  const filteredMonths = MONTHS.filter(m => 
    m.toLowerCase().includes(monthSearch.toLowerCase())
  );

  const years = Array.from({ length: 2100 - 2024 + 1 }, (_, i) => 2024 + i);
  const filteredYears = years.filter(y => 
    y.toString().includes(yearSearch)
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (monthRef.current && !monthRef.current.contains(e.target as Node)) {
        setShowMonthDropdown(false);
      }
      if (yearRef.current && !yearRef.current.contains(e.target as Node)) {
        setShowYearDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (window.confirm('⚠️ Warning: Really want to Logout?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <button onClick={toggleSidebar} className="header-hamburger">☰</button>

        <div ref={monthRef} className="header-dropdown-wrapper">
          <button onClick={() => setShowMonthDropdown(!showMonthDropdown)} className="header-dropdown-btn">
            <span>{MONTHS[selectedMonth]}</span>
            <span style={{ color: '#9ca3af' }}>▾</span>
          </button>
          {showMonthDropdown && (
            <div className="header-dropdown-menu">
              <input type="text" placeholder="Search month..." value={monthSearch} onChange={(e) => setMonthSearch(e.target.value)} autoFocus />
              {filteredMonths.map((m, idx) => (
                <button key={idx} onClick={() => { setSelectedMonth(idx); setShowMonthDropdown(false); setMonthSearch(''); }} className={`header-dropdown-item ${selectedMonth === idx ? 'active' : ''}`}>
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>

        <div ref={yearRef} className="header-dropdown-wrapper">
          <button onClick={() => setShowYearDropdown(!showYearDropdown)} className="header-dropdown-btn">
            <span>{selectedYear}</span>
            <span style={{ color: '#9ca3af' }}>▾</span>
          </button>
          {showYearDropdown && (
            <div className="header-dropdown-menu">
              <input type="text" placeholder="Search year..." value={yearSearch} onChange={(e) => setYearSearch(e.target.value)} autoFocus />
              {filteredYears.map((y) => (
                <button key={y} onClick={() => { setSelectedYear(y); setShowYearDropdown(false); setYearSearch(''); }} className={`header-dropdown-item ${selectedYear === y ? 'active' : ''}`}>
                  {y}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="header-right">
        <div ref={profileRef}>
          <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="header-avatar">
            {avatarLetter}
          </button>
          {showProfileMenu && (
            <div className="header-profile-menu">
              <div className="profile-info">
                <div className="name">{user?.name}</div>
                <div className="email">{user?.email}</div>
              </div>
              <button onClick={handleLogout} className="profile-logout">🚪 Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;