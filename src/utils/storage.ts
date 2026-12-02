import { User, DayEvent, AppSettings } from '../types';

const USERS_KEY = 'planova_users';
const EVENTS_KEY = 'planova_events';
const SETTINGS_KEY = 'planova_settings';
const SESSION_KEY = 'planova_session';

// ---------- USERS ----------
export const getUsers = (): User[] => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const findUserByEmail = (email: string): User | undefined => {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
};

export const createUser = (user: User): User => {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return user;
};

export const deleteUserByEmail = (email: string): boolean => {
  let users = getUsers();
  const initialLength = users.length;
  users = users.filter(u => u.email.toLowerCase() !== email.toLowerCase());
  if (users.length === initialLength) return false;
  saveUsers(users);
  // Clear all events of this user as well
  const allEvents = getEvents();
  const filteredEvents = allEvents.filter(e => e.userId !== email); // assuming userId is email for simplicity, or use id
  saveEvents(filteredEvents);
  return true;
};

// ---------- EVENTS ----------
export const getEvents = (): DayEvent[] => {
  const data = localStorage.getItem(EVENTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveEvents = (events: DayEvent[]) => {
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
};

export const getEventsForDate = (userId: string, date: string): DayEvent[] => {
  return getEvents().filter(e => e.userId === userId && e.date === date);
};

export const addEvent = (event: DayEvent): DayEvent => {
  const events = getEvents();
  events.push(event);
  saveEvents(events);
  return event;
};

export const updateEvent = (updatedEvent: DayEvent): DayEvent => {
  let events = getEvents();
  const index = events.findIndex(e => e.id === updatedEvent.id);
  if (index !== -1) {
    events[index] = updatedEvent;
    saveEvents(events);
  }
  return updatedEvent;
};

export const deleteEvent = (eventId: string) => {
  let events = getEvents();
  events = events.filter(e => e.id !== eventId);
  saveEvents(events);
};

// ---------- SESSION ----------
export const getSession = (): User | null => {
  const data = localStorage.getItem(SESSION_KEY);
  return data ? JSON.parse(data) : null;
};

export const setSession = (user: User) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

// ---------- SETTINGS ----------
export const getSettings = (userId: string): AppSettings => {
  const data = localStorage.getItem(`${SETTINGS_KEY}_${userId}`);
  if (data) return JSON.parse(data);
  // Default settings
  return {
    userId,
    themeColor: '#EAB308', // Tailwind yellow-500
    defaultFontFamily: 'Inter, sans-serif',
    defaultFontSize: 16,
  };
};

export const saveSettings = (settings: AppSettings) => {
  localStorage.setItem(`${SETTINGS_KEY}_${settings.userId}`, JSON.stringify(settings));
};