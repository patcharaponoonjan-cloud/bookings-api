export interface Booking {
  id: number;
  room: 'R301' | 'R302' | 'R401' | 'R402';
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-15', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Alice Smith', date: '2026-12-15', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'วิภาดา รักเรียน', date: '2026-12-16', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookedBy: 'Bob Johnson', date: '2026-12-16', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'ณัฐพล มั่นคง', date: '2026-12-17', startHour: 8, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'กมลวรรณ สุขใจ', date: '2026-12-17', startHour: 15, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'Charlie Brown', date: '2026-12-18', startHour: 9, hours: 3 },
  { id: 8, room: 'R402', bookedBy: 'ธนากร เก่งกล้า', date: '2026-12-18', startHour: 11, hours: 1 },
  { id: 9, room: 'R301', bookedBy: 'ปิยะธิดา สดใส', date: '2026-12-19', startHour: 13, hours: 2 },
  { id: 10, room: 'R401', bookedBy: 'David Wilson', date: '2026-12-19', startHour: 16, hours: 2 },
];