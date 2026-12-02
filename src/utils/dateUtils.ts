import { 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  getDay, 
  format, 
  isToday 
} from 'date-fns';

// 0 = Sunday, 1 = Monday ... as per spec (Sunday to Saturday)
export const getMonthMatrix = (year: number, month: number) => {
  const date = new Date(year, month);
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  const days = eachDayOfInterval({ start, end });

  // Get the day of the week for the 1st (0=Sun, 1=Mon ...)
  const startDayOfWeek = getDay(start); 

  // Create empty slots for days before the 1st
  const totalSlots = Math.ceil((startDayOfWeek + days.length) / 7) * 7;
  const matrix = [];
  
  // Add nulls for leading empty days
  for (let i = 0; i < startDayOfWeek; i++) {
    matrix.push(null);
  }

  // Add actual days
  days.forEach(day => matrix.push(day));

  // Add nulls for trailing empty days
  while (matrix.length < totalSlots) {
    matrix.push(null);
  }

  // Split into rows of 7 (weeks)
  const weeks = [];
  for (let i = 0; i < matrix.length; i += 7) {
    weeks.push(matrix.slice(i, i + 7));
  }
  return weeks;
};

export const formatDateKey = (date: Date) => format(date, 'yyyy-MM-dd');
export const getTodayKey = () => formatDateKey(new Date());