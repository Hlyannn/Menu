export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  imageUrl?: string;
}

export const menuItems: MenuItem[] = [
  // Smoothies
  { id: 1, name: "Coco Milk Smoothie", price: 4000, category: "Smoothie", imageUrl: "/images/coco-milk-smoothie.png" },
  { id: 2, name: "ထောပတ်သီး Smoothie", price: 4000, category: "Smoothie", imageUrl: "/images/avocado-smoothie.png" },
  { id: 3, name: "ပင်မှည့် Smoothie", price: 4000, category: "Smoothie", imageUrl: "/images/passion-fruit-smoothie.png" },
  { id: 4, name: "Strawberry Milk Smoothie", price: 4000, category: "Smoothie", imageUrl: "/images/strawberry-smoothie.png" },
  { id: 5, name: "Mango Smoothie", price: 4000, category: "Smoothie", imageUrl: "/images/mango-smoothie.png" },
  { id: 6, name: "ငှက်ပျော Milk Smoothie", price: 4000, category: "Smoothie", imageUrl: "/images/banana-milk-smoothie.png" },
  
  // Bubbles
  { id: 7, name: "Coco Milk Bubble", price: 4000, category: "Bubble", imageUrl: "/images/coco-milk-bubble.png" },
  { id: 8, name: "Taro Milk Bubble", price: 4000, category: "Bubble", imageUrl: "/images/taro-milk-bubble.png" },
  { id: 9, name: "Green Tea Bubble", price: 4000, category: "Bubble", imageUrl: "/images/green-tea-bubble.png" },
  { id: 10, name: "Strawberry Milk Bubble", price: 4000, category: "Bubble", imageUrl: "/images/strawberry-milk-bubble.png" },
  { id: 11, name: "Chocolate Bubble", price: 4000, category: "Bubble", imageUrl: "/images/chocolate-bubble.png" },
  { id: 12, name: "Coco Strawberry Bubble", price: 4000, category: "Bubble", imageUrl: "/images/coco-strawberry-bubble.png" },
  
  // Soda / Cheese / Coffee
  { id: 13, name: "သံပရာ Soda", price: 4000, category: "Soda", imageUrl: "/images/lemon-soda.png" },
  { id: 14, name: "Mango Cheese", price: 4500, category: "Cheese", imageUrl: "/images/mango-cheese.png" },
  { id: 15, name: "Green Tea Cheese", price: 4500, category: "Cheese", imageUrl: "/images/green-tea-cheese.png" },
  { id: 16, name: "Thai Tea Cheese", price: 4500, category: "Cheese", imageUrl: "/images/thai-tea-cheese.png" },
  { id: 17, name: "Cappuccino", price: 4000, category: "Coffee", imageUrl: "/images/cappuccino.png" },
  { id: 18, name: "Americanno", price: 3000, category: "Coffee", imageUrl: "/images/americano.png" }
];
