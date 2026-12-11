export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูกรอบไข่ดาว', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 55, spicyLevel: 4 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก', shop: 'เจ๊นกเตี๋ยวเรือ', category: 'noodle', price: 45, spicyLevel: 3 },
  { id: 3, name: 'ชาไทยเย็นหวานน้อย', shop: 'น้ำหวานลุงพล', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 5, name: 'ข้าวผัดต้มยำทะเล', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 65, spicyLevel: 4 },
  { id: 6, name: 'บะหมี่หมูแดงหมูกรอบ', shop: 'เจ๊นกเตี๋ยวเรือ', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 7, name: 'โกโก้เย็นปั่น', shop: 'น้ำหวานลุงพล', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 50, spicyLevel: 0 },
  { id: 9, name: 'ข้าวไก่ทอดซอสเกาหลี', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 60, spicyLevel: 2 },
  { id: 10, name: 'เย็นตาโฟต้มยำทะเล', shop: 'เจ๊นกเตี๋ยวเรือ', category: 'noodle', price: 55, spicyLevel: 5 },
];