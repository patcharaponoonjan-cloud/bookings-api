export interface Equipment {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง Sony Alpha A7 IV', type: 'camera', status: 'available', pricePerDay: 800, year: 2566 },
  { id: 2, name: 'โน้ตบุ๊ก MacBook Pro 14', type: 'laptop', status: 'borrowed', pricePerDay: 650, year: 2567 },
  { id: 3, name: 'เซนเซอร์วัดอุณหภูมิ DHT22', type: 'sensor', status: 'available', pricePerDay: 50, year: 2565 },
  { id: 4, name: 'โปรเจกเตอร์ Epson EB-X51', type: 'projector', status: 'available', pricePerDay: 400, year: 2564 },
  { id: 5, name: 'กล้อง Canon EOS R6', type: 'camera', status: 'repair', pricePerDay: 750, year: 2566 },
  { id: 6, name: 'โน้ตบุ๊ก Dell XPS 15', type: 'laptop', status: 'available', pricePerDay: 600, year: 2567 },
  { id: 7, name: 'เซนเซอร์วัดระยะ Ultrasonic', type: 'sensor', status: 'borrowed', pricePerDay: 40, year: 2565 },
  { id: 8, name: 'โปรเจกเตอร์ BenQ TH585', type: 'projector', status: 'available', pricePerDay: 450, year: 2566 },
  { id: 9, name: 'กล้อง GoPro Hero 12', type: 'camera', status: 'available', pricePerDay: 300, year: 2568 },
  { id: 10, name: 'โน้ตบุ๊ก Lenovo ThinkPad X1', type: 'laptop', status: 'available', pricePerDay: 550, year: 2568 },
];