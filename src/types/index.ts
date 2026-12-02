export interface User {
  id: string;
  name: string;
  email: string;
  phone: string; // +91XXXXXXXXXX
  password: string;
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface DayEvent {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  hour: number; // 0 to 23
  title: string;
  description?: string;
  isChecklist: boolean;
  checklistItems?: ChecklistItem[];
  // Customization
  fontFamily?: string;
  fontSize?: number; // 12-24
  fontColor?: string; // hex code
}

export interface AppSettings {
  userId: string;
  themeColor: string; // default 'yellow'
  defaultFontFamily: string;
  defaultFontSize: number;
}

// For Auth context
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}