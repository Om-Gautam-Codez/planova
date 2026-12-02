import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getEvents } from '../../utils/storage';
import { DayEvent } from '../../types';
import { Link } from 'react-router-dom';

const SchedulePage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<DayEvent[]>([]);

  useEffect(() => {
    if (user) {
      const all = getEvents().filter(e => e.userId === user.id);
      all.sort((a, b) => a.date.localeCompare(b.date) || a.hour - b.hour);
      setEvents(all);
    }
  }, [user]);

  if (events.length === 0) {
    return (
      <div className="schedule-empty">
        <div className="schedule-empty-icon">📭</div>
        <p>No events scheduled yet.</p>
        <Link to="/">Go to Calendar</Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="schedule-header">📋 Your Schedule</h2>
      {events.map(ev => (
        <div key={ev.id} className="schedule-item">
          <div className="schedule-item-header">
            <div>
              <span className="schedule-item-meta">{ev.date} • {String(ev.hour).padStart(2, '0')}:00</span>
              {ev.isChecklist ? (
                <div className="schedule-item-checklist">
                  {ev.checklistItems?.map(item => (
                    <div key={item.id} className={`schedule-item-checklist-item ${item.completed ? 'completed' : ''}`}>
                      <span>☐</span> {item.text}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="schedule-item-title" style={{ fontFamily: ev.fontFamily, fontSize: ev.fontSize, color: ev.fontColor }}>
                  {ev.title}
                </div>
              )}
            </div>
            <Link to={`/day/${ev.date}`} className="schedule-item-view-btn">View Day</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SchedulePage;