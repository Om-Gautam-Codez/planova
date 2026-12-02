import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { format } from 'date-fns';

const HomePage = () => {
  const { selectedMonth, selectedYear, settings, updateSettings, setSelectedMonth, setSelectedYear } = useApp();
  const navigate = useNavigate();

  const themeColor = settings?.themeColor || '#eab308';

  const firstDay = new Date(selectedYear, selectedMonth, 1);
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const startDayOfWeek = firstDay.getDay();

  const today = new Date();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth();
  const todayYear = today.getFullYear();

  const monthName = format(new Date(selectedYear, selectedMonth), 'MMMM yyyy');

  const handleDateClick = (day: number) => {
    const dateStr = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    navigate(`/day/${dateStr}`);
  };

  const days = [];
  const totalDays = startDayOfWeek + daysInMonth;
  const rows = Math.ceil(totalDays / 7);

  for (let i = 0; i < rows * 7; i++) {
    const dayNumber = i - startDayOfWeek + 1;
    if (i < startDayOfWeek || dayNumber > daysInMonth) {
      days.push(null);
    } else {
      days.push(dayNumber);
    }
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const isToday = (day: number) => {
    return day === todayDate && selectedMonth === todayMonth && selectedYear === todayYear;
  };

  // ✅ FIX: "Today" button ab context update karega, page reload nahi
  const goToToday = () => {
    const now = new Date();
    setSelectedMonth(now.getMonth());
    setSelectedYear(now.getFullYear());
  };

  const themeColors = [
    { name: 'Yellow', value: '#eab308' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Teal', value: '#14b8a6' },
  ];

  return (
    <div>
      <div className="calendar-header">
        <h2 className="calendar-title">{monthName}</h2>
        <div className="calendar-controls">
          <div className="theme-picker">
            <span className="theme-picker-label">Theme</span>
            {themeColors.map((color) => (
              <button
                key={color.name}
                onClick={() => updateSettings({ themeColor: color.value })}
                className={`theme-color-btn ${themeColor === color.value ? 'active' : ''}`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
          <button className="today-btn" onClick={goToToday} style={{ backgroundColor: themeColor }}>
            📍 Today
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        <div className="calendar-weekdays">
          {weekDays.map(day => (
            <div key={day} className="calendar-weekday">{day}</div>
          ))}
        </div>
        <div className="calendar-days">
          {days.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="calendar-cell empty" />;
            }
            const isTodayDate = isToday(day);
            return (
              <div
                key={`day-${day}`}
                onClick={() => handleDateClick(day)}
                className={`calendar-cell ${isTodayDate ? 'today' : ''}`}
              >
                <div
                  className={`calendar-date-num ${isTodayDate ? 'today' : ''}`}
                  style={{ backgroundColor: isTodayDate ? themeColor : 'transparent' }}
                >
                  {day}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="calendar-footer">💡 Click on any date to add tasks or checklists</div>
    </div>
  );
};

export default HomePage;