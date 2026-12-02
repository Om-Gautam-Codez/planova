import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getEventsForDate, addEvent, updateEvent, deleteEvent } from '../../utils/storage';
import { DayEvent, ChecklistItem } from '../../types';

const FONTS = [
  'Aptos', 'Aptos Display', 'Aptos Narrow', 'Arial', 'Arial Black',
  'Calibri', 'Calibri Light', 'Century Gothic', 'Franklin Gothic Medium',
  'Segoe UI', 'Segoe UI Semibold', 'Trebuchet MS', 'Tahoma', 'Verdana',
  'Book Antiqua', 'Cambria', 'Cambria Math', 'Century', 'Garand', 'Georgia',
  'Garamond', 'Palatino Linotype', 'Times New Roman', 'Consolas',
  'Courier New', 'Lucida Console', 'MS Gothic', 'Arial Rounded MT Bold',
  'Comic Sans MS', 'Copperplate Gothic Bold', 'Impact', 'Lucida Handwriting'
];

const DayDetailPage = () => {
  const { date } = useParams<{ date: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState<DayEvent[]>([]);
  const [inputText, setInputText] = useState('');
  const [inputMode, setInputMode] = useState<'text' | 'checklist'>('text');

  useEffect(() => {
    if (user && date) {
      const data = getEventsForDate(user.id, date);
      setEvents(data);
    }
  }, [user, date]);

  if (!date) return <div>Invalid date</div>;

  const eventMap = new Map<number, DayEvent>();
  events.forEach(ev => eventMap.set(ev.hour, ev));

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const handleAddOrUpdate = (hour: number, title: string, isChecklist: boolean) => {
    if (!user || !title.trim()) return;
    const existing = eventMap.get(hour);
    if (existing) {
      const updated: DayEvent = { ...existing, title: title.trim(), isChecklist };
      if (isChecklist && !updated.checklistItems) {
        updated.checklistItems = [{ id: Date.now().toString(), text: title.trim(), completed: false }];
      }
      updateEvent(updated);
      setEvents(prev => prev.map(e => e.id === updated.id ? updated : e));
    } else {
      const newEvent: DayEvent = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        userId: user.id,
        date: date,
        hour: hour,
        title: title.trim(),
        isChecklist: isChecklist,
        checklistItems: isChecklist ? [{ id: Date.now().toString(), text: title.trim(), completed: false }] : [],
        fontFamily: 'Segoe UI',
        fontSize: 16,
        fontColor: '#000000',
      };
      addEvent(newEvent);
      setEvents(prev => [...prev, newEvent]);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this event?')) {
      deleteEvent(id);
      setEvents(prev => prev.filter(e => e.id !== id));
    }
  };

  const handleChecklistToggle = (eventId: string, itemId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event || !event.checklistItems) return;
    const updatedItems = event.checklistItems.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    const updatedEvent = { ...event, checklistItems: updatedItems };
    updateEvent(updatedEvent);
    setEvents(prev => prev.map(e => e.id === eventId ? updatedEvent : e));
  };

  const handleAddChecklistItem = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    const text = prompt('Enter checklist item:');
    if (!text?.trim()) return;
    const newItem: ChecklistItem = { id: Date.now().toString(), text: text.trim(), completed: false };
    const updatedItems = [...(event.checklistItems || []), newItem];
    const updatedEvent = { ...event, checklistItems: updatedItems };
    updateEvent(updatedEvent);
    setEvents(prev => prev.map(e => e.id === eventId ? updatedEvent : e));
  };

  const updateEventStyle = (eventId: string, field: keyof DayEvent, value: any) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    const updated = { ...event, [field]: value };
    updateEvent(updated);
    setEvents(prev => prev.map(e => e.id === eventId ? updated : e));
  };

  return (
    <div>
      <button onClick={() => navigate('/')} className="day-detail-back">← Back to Month</button>
      <h2 className="day-detail-title">📅 {date}</h2>

      {hours.map(hour => {
        const event = eventMap.get(hour);
        return (
          <div key={hour} className="day-detail-hour">
            <div className="day-detail-time">{String(hour).padStart(2, '0')}:00</div>
            <div className="day-detail-content">
              {event ? (
                <>
                  {event.isChecklist ? (
                    <div>
                      {event.checklistItems?.map(item => (
                        <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input type="checkbox" checked={item.completed} onChange={() => handleChecklistToggle(event.id, item.id)} />
                          <span className={`day-detail-event-text ${item.completed ? 'completed' : ''}`} style={{ fontFamily: event.fontFamily, fontSize: event.fontSize, color: item.completed ? '#9ca3af' : (event.fontColor || '#000') }}>
                            {item.text}
                          </span>
                        </div>
                      ))}
                      <button onClick={() => handleAddChecklistItem(event.id)} style={{ fontSize: '12px', color: '#eab308', border: 'none', background: 'none', cursor: 'pointer', marginTop: '4px' }}>+ Add item</button>
                    </div>
                  ) : (
                    <div className="day-detail-event-text" style={{ fontFamily: event.fontFamily, fontSize: event.fontSize, color: event.fontColor || '#000' }}>
                      {event.title}
                    </div>
                  )}
                  <div className="day-detail-controls">
                    <select value={event.fontFamily || 'Segoe UI'} onChange={(e) => updateEventStyle(event.id, 'fontFamily', e.target.value)}>
                      {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                    <select value={event.fontSize || 16} onChange={(e) => updateEventStyle(event.id, 'fontSize', parseInt(e.target.value))}>
                      {Array.from({ length: 19 }, (_, i) => i + 12).map(s => <option key={s} value={s}>{s}px</option>)}
                    </select>
                    <input type="color" value={event.fontColor || '#000000'} onChange={(e) => updateEventStyle(event.id, 'fontColor', e.target.value)} />
                    <button className="day-detail-delete" onClick={() => handleDelete(event.id)}>✕</button>
                  </div>
                </>
              ) : (
                <>
                  <button className={`day-detail-mode-btn ${inputMode === 'text' ? 'active' : 'inactive'}`} onClick={() => setInputMode('text')}>Text</button>
                  <button className={`day-detail-mode-btn ${inputMode === 'checklist' ? 'active' : 'inactive'}`} onClick={() => setInputMode('checklist')}>Checklist</button>
                  <input type="text" placeholder={`Add ${inputMode}...`} value={inputText} onChange={(e) => setInputText(e.target.value)} className="day-detail-input" onKeyDown={(e) => { if (e.key === 'Enter' && inputText.trim()) { handleAddOrUpdate(hour, inputText.trim(), inputMode === 'checklist'); setInputText(''); } }} />
                  {inputText.trim() && <button className="day-detail-add-btn" onClick={() => { handleAddOrUpdate(hour, inputText.trim(), inputMode === 'checklist'); setInputText(''); }}>Add</button>}
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DayDetailPage;