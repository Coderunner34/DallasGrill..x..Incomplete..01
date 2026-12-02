export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  labels?: string[];
  prepTime?: string;
  dietary?: string[];
  available?: boolean;
  nutrition?: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  hasSpiceLevel?: boolean;
  addOns?: { name: string; price: number }[];
}
export interface AppSettings {
  name: string;
  slogan: string;
  logo: string;
  whatsappNumber: string;
  mpesaNumber: string;
  mpesaTill: string;
  location: string;
  operatingHours: string;
}

export const defaultSettings: AppSettings = {
  name: "Dallas Grill and Butchery",
  slogan: "Good Food. Bold Flavour.",
  logo: "DG",
  whatsappNumber: "254117623326",
  mpesaNumber: "0117623326",
  mpesaTill: "3534818",
  location: "Kiambu CBD, Opposite Governor's Office",
  operatingHours: "Open Daily: Monday – Sunday (Closes 11 PM)"
};
// ─── LOCAL IMAGE IMPORTS ───
import shawarmaImg from '../imports/DallasPictures/shawarma.jpeg';
import chomaImg from '../imports/DallasPictures/4beefchoma.jpeg';
import fishImg from '../imports/DallasPictures/fish4.jpeg';
import goatImg from '../imports/DallasPictures/chomagoat.jpeg';
import cappuccinoImg from '../imports/DallasPictures/capuccino.jpeg';
import iceCreamscoopImg from '../imports/DallasPictures/icecreamscoop.jpeg';
import icecreamhalfImg from '../imports/DallasPictures/icecreamhalf.jpeg';
import icecream300Img from '../imports/DallasPictures/icecream300.jpeg';
import milkshakeImg from '../imports/DallasPictures/milkshake.jpeg';
import breakfastImg from '../imports/DallasPictures/Breakfastplatter.jpeg';
import breakfast2Img from '../imports/DallasPictures/breakfastkubwa.jpeg';
import whiteCoffeeImg from '../imports/DallasPictures/capuccino.jpeg';

// If you need the web link, just define it as a variable
const freshfruitsmoothieImg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn3p-2ToKb6fnQHM--E-pYG68HrCWzXro1ELzyD4dftqE2rVAKvIIlPmw&s=10";



const CHOMA_IMG  = "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80";
const WETFRY_IMG = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80";
const DRYFRY_IMG = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80";
const CHICKEN_IMG = "https://images.unsplash.com/photo-1598103442097-8b74394b95c1?auto=format&fit=crop&w=800&q=80";
const BROILER_IMG = "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80";
const FISH_IMG    = "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80";
const CHIPS_IMG   = "https://images.unsplash.com/photo-1576107232684-1279f814b29f?auto=format&fit=crop&w=800&q=80";
const UGALI_IMG   = "https://thefableofbede.wordpress.com/wp-content/uploads/2014/01/l.jpg";
const RICE_IMG    = "https://hungerend.com/wp-content/uploads/2022/03/plain-rice-min.jpg";
const COFFEE_IMG  = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80";
const EGGS_IMG    = "https://youthvillage.co.ke/wp-content/uploads/egg-fry-1023x600.jpg";
const JUICE_IMG   = "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80";
const SODA_IMG    = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTDf5qUTasQtS_kx2mlO5noZm26aBYhjr3CUIodWnavBuvSHC5FIw07ds&s=10";
const WATER_IMG   = "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80";
const PLATTER_IMG = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80";
const COMBO_IMG   = "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80";
const PORK_IMG    = "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80";
const PILAU_IMG   = "https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=800&q=80";
const BREAKFAST_IMG = "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?auto=format&fit=crop&w=800&q=80";

export const defaultMenuItems: MenuItem[] = [


    // ═══════════════════════════════════════════════
  // QUICK BITES (New)
  // ═══════════════════════════════════════════════
  {
    id: "bt-1",
    name: "Shawarma",
    description: "Served with chips and dipping sauce. Wrapped fresh.",
    price: 300,
    image: shawarmaImg,
    category: "bites",
    labels: ["Popular", "New"],
    prepTime: "10-15 mins",
    dietary: ["High Protein"],
    available: true,
  },
  {
    id: "bt-2",
    name: "Burger",
    description: "Served with small chips and dipping sauce. Juicy beef patty.",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfSIRtiDhr0cD_kXO03vEbek9vkHVf4afdbUsNAmJhOg&s=10",
    category: "bites",
    labels: ["New"],
    prepTime: "12-15 mins",
    dietary: ["High Protein"],
    available: true,
  },
  {
    id: "bt-3",
    name: "Hotdog",
    description: "Classic hotdog with your choice of toppings.",
    price: 200,
    image: "https://i.ytimg.com/vi/y7lDLGwRd_o/maxresdefault.jpg",
    category: "bites",
    labels: [],
    prepTime: "8-10 mins",
    dietary: [],
    available: true,
  },
  {
    id: "bt-4",
    name: "Choma Sausage",
    description: "Grilled sausage, smoky and savory.",
    price: 150,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrRB-vK5WbQEe3-JErUKfK6keEVlSdOuZJdZs2u4DLv9tetFT34PzgTJ8&s=10",
    category: "bites",
    labels: ["Popular"],
    prepTime: "10-12 mins",
    dietary: ["High Protein"],
    available: false,
  },
  {
    id: "bt-5",
    name: "Mishikaki",
    description: "Tender beef skewers, marinated and grilled.",
    price: 100,
    image: "https://publish.eastleighvoice.co.ke/mugera_lock/uploads/2025/03/Mshikaki.jpg",
    category: "bites",
    labels: ["Popular"],
    prepTime: "10-15 mins",
    dietary: ["High Protein"],
    available: false,
  },

  // ═══════════════════════════════════════════════
  // BARISTA CORNER (New)
  // ══════════════════════════════════════════════
  {
    id: "cf-1",
    name: "Americano",
    description: "Rich espresso diluted with hot water for a smooth, bold cup.",
    price: 250,
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=800&q=80",
    category: "coffee",
    labels: ["Popular"],
    prepTime: "5 mins",
    dietary: ["Vegan"],
    available: true,
  },
  {
    id: "cf-2",
    name: "Espresso",
    description: "A concentrated shot of our signature dark roast.",
    price: 250,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTghOTx6rvON4DMfqXlq-WYlSecFBhURZmNjAJJNDQrng&s=10",
    category: "coffee",
    labels: [],
    prepTime: "3 mins",
    dietary: ["Vegan"],
    available: true,
  },
  {
    id: "cf-3",
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk, and silky foam.",
    price: 250,
    image: cappuccinoImg,
    category: "coffee",
    labels: ["Popular"],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "cf-4",
    name: "Café Latte",
    description: "Smooth espresso with plenty of steamed milk.",
    price: 250,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80",
    category: "coffee",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "cf-5",
    name: "Café Mocha",
    description: "Espresso blended with chocolate and steamed milk.",
    price: 250,
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80",
    category: "coffee",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },

  // ═══════════════════════════════════════════════
  // SWEET TREATS (New)
  // ═══════════════════════════════════════════════
  {
    id: "sw-1",
    name: "Ice Cream Cone",
    description: "Classic single scoop on a fresh cone. Choose your flavor.",
    price: 50,
    image: iceCreamscoopImg,
    category: "sweets",
    labels: ["New", "Popular"],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "sw-2",
    name: "Ice Cream Glass (250ml)",
    description: "Two scoops of your favorite flavor in a glass. Vanilla, Strawberry, Mango, etc.",
    price: 150,
    image: icecreamhalfImg,
    category: "sweets",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "sw-3",
    name: "Ice Cream Glass (500ml)",
    description: "Four scoops of pure joy. Perfect for sharing. Mix any flavors.",
    price: 300,
    image: icecream300Img,
    category: "sweets",
    labels: ["Popular"],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "sw-4",
    name: "Milkshake",
    description: "Thick and creamy. Choose your flavor: Vanilla, Strawberry, Mango, Pistachio, Blueberry, Salted Caramel, Oreo, or Chocolate.",
    price: 300,
    image: milkshakeImg,
    category: "sweets",
    labels: ["Popular"],
    prepTime: "7 mins",
    dietary: ["Vegetarian"],
    available: true,
  },

  // ═══════════════════════════════════════════════
  // JUICES & MOCKTAILS (New)
  // ═══════════════════════════════════════════════
  {
    id: "jc-1",
    name: "Fresh Juice",
    description: "Freshly squeezed. Flavors: Mango, Passion, Pineapple, Melon, Orange.",
    price: 250,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
    category: "beverages",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegan"],
    available: true,
  },
  {
    id: "jc-2",
    name: "Fresh Fruit Smoothie",
    description: "Blended thick with fresh fruit and yogurt.",
    price: 350,
    image: freshfruitsmoothieImg,
    category: "beverages",
    labels: ["New"],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "jc-3",
    name: "Refreshing Fruit Salad",
    description: "A refreshing bowl of chopped seasonal fruits.",
    price: 150,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP9s1sse8vcf5E3EP6qp40E1Qwf8qlK0q2aqvwMp6doaoRa3s6bHWiChF6&s=10",
    category: "bites",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegan"],
    available: true,
  },
  {
    id: "jc-4",
    name: "Fruit Salad with Ice Cream",
    description: "Fruit salad topped with a scoop of vanilla ice cream.",
    price: 250,
    image: "https://images.discoverkenya.co.ke/businesses/553/2811/oliveira-restaurant-nairobi-69662d48d76b7.jpg",
    category: "bites",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "jc-5",
    name: "Virgin Mojito",
    description: "Mint, lime, and soda over crushed ice. Very refreshing.",
    price: 250,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    category: "beverages",
    labels: ["Popular"],
    prepTime: "5 mins",
    dietary: ["Vegan"],
    available: true,
  },
  {
    id: "jc-6",
    name: "Passion Mint Cooler",
    description: "Tangy passion fruit with a hint of fresh mint.",
    price: 250,
    image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=80",
    category: "beverages",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegan"],
    available: true,
  },
  {
    id: "jc-7",
    name: "Tropical Sunrise",
    description: "A vibrant mix of orange, pineapple, and grenadine.",
    price: 250,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEJOC3ty7w99bqGM8A1yGedl0s1XjUrrC15Or7HiOBQg&s=100",
    category: "beverages",
    labels: [],
    prepTime: "5 mins",
    dietary: ["Vegan"],
    available: true,
  },




  // ═══════════════════════════════════════════════
  // BREAKFAST
  // ═══════════════════════════════════════════════
  {
    id: "bk-1",
    name: "Classic Starter",
    description: "African Tea + pancake + 2 samosa + 2 sausage . The perfect Kiambu morning — warm, filling, and freshly made.",
    price: 420,
    image: breakfastImg,
    category: "breakfast",
    labels: ["Popular", "Chef's Special"],
    prepTime: "10-15 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 480, protein: 28, carbs: 42, fats: 22 }
  },
  {
    id: "bk-2",
    name: "King's Breakfast",
    description: "African Tea + 2 Eggs + 2 Sausage + 2 Pancakes + 2 samosas + 1 drumstick & small fries. High-protein start for a long day. perfect for a hearty breaksfast. Serving 2 persons",
    price: 550,
    image: breakfast2Img ,
    category: "breakfast",
    labels: ["Popular", "Chef's Special"],
    prepTime: "10-15 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 520, protein: 32, carbs: 38, fats: 24 }
  },
  {
    id: "bk-3",
    name: "Hearty Morning",
    description: "Milk (Glass) + 1 Pancake + 1 sausage. Soft golden pancakes, warm milk, and a juicy smokie — a warm embrace in a plate.",
    price: 200,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDLwtP0oz1jX5eXSct3vkDXm1XwjQ2-p3Xi5hoE3cU2A&s=10",
    category: "breakfast",
    labels: ["Chef's Special"],
    prepTime: "8-12 mins",
    dietary: [],
    available: true,
    nutrition: { calories: 420, protein: 18, carbs: 55, fats: 16 }
  },
  {
    id: "bk-4",
    name: "African Comfort",
    description: "Chai Dawa + Nduma + Sausage. Our spiced ginger-herb tea paired with boiled arrowroot and a sausage. Classic Kenyan comfort.",
    price: 300,
    image: "https://www.homeluxkenya.com/cdn/shop/files/FB_IMG_1689250265183.webp?v=1690130561&width=1214",
    category: "breakfast",
    labels: ["Chef's Special"],
    prepTime: "8-10 mins",
    dietary: [],
    available: true,
    nutrition: { calories: 380, protein: 14, carbs: 58, fats: 12 }
  },
  {
    id: "bk-5",
    name: "Light and Tasty",
    description: "Black Coffee + Chapati + Samosa. A light, crispy start — freshly fried samosa, warm chapati, and bold black coffee.",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtVsiRYgADN3GuR0oSygrSBi2MY9fJBfZOT5UBH-xJ0w&s",
    category: "breakfast",
    labels: ["Chef's Special"],
    prepTime: "5-10 mins",
    dietary: [],
    available: true,
    nutrition: { calories: 350, protein: 10, carbs: 62, fats: 14 }
  },
  {
    id: "bk-6",
    name: "Omelette (2 Eggs)",
    description: "Fluffy, lightly seasoned two-egg omelette. Pairs perfectly with toast or chapati.",
    price: 150,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5dWuKOBqW_XP9Xz6wTKuOyvTenaa7WvU1dMevaM55IA&s=10",
    category: "breakfast",
    labels: [],
    prepTime: "5-8 mins",
    dietary: ["Vegetarian", "High Protein"],
    available: true,
    nutrition: { calories: 220, protein: 14, carbs: 2, fats: 16 }
  },
  {
    id: "bk-7",
    name: "Eggs (2)",
    description: "Two fresh eggs cooked to your preference — fried, boiled, or scrambled. Simple and satisfying.",
    price: 100,
    image: EGGS_IMG,
    category: "breakfast",
    labels: [],
    prepTime: "5-8 mins",
    dietary: ["Vegetarian", "High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 160, protein: 12, carbs: 1, fats: 11 }
  },
  {
    id: "bk-8",
    name: "Tea (African)",
    description: "Rich, creamy traditional Kenyan chai brewed with fresh milk, tea leaves, and spices.",
    price: 50,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR5ZhVCx0RRtNs60KX4n8vxntJXb6LJXjVAI0RZuGs_g&s=10",
    category: "breakfast",
    labels: [],
    prepTime: "3-5 mins",
    dietary: ["Vegetarian"],
    available: true,
    nutrition: { calories: 80, protein: 3, carbs: 12, fats: 3 }
  },
  {
    id: "bk-9",
    name: "White Coffee",
    description: "Smooth, creamy coffee brewed Kenyan-style with warm milk. The morning ritual of Kiambu.",
    price: 100,
    image: whiteCoffeeImg,
    category: "breakfast",
    labels: [],
    prepTime: "3-5 mins",
    dietary: ["Vegetarian"],
    available: true,
    nutrition: { calories: 100, protein: 4, carbs: 10, fats: 4 }
  },

  // ═══════════════════════════════════════════════
  // BEVERAGES
  // ═══════════════════════════════════════════════
  {
    id: "bev-1",
    name: "Dasani Water (500ml)",
    description: "Chilled purified mineral water. Stay hydrated while you enjoy the best choma in Kiambu.",
    price: 50,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6JbdtXPNmQ0F4jwTFhfYvOfvoS4bihXwZEX1y3MDU8A&s=10",
    category: "beverages",
    labels: [],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 0, protein: 0, carbs: 0, fats: 0 }
  },
  {
    id: "bev-2",
    name: "Dasani Water (1L)",
    description: "Large 1-litre bottle of purified mineral water. Perfect for sharing at the table.",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS77oLp2Omz--9OurcWHjm1d3BP84_ICeT1vvDikAxtUg&s=10",
    category: "beverages",
    labels: [],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 0, protein: 0, carbs: 0, fats: 0 }
  },
  {
    id: "bev-3",
    name: "Keringet Sparkling (500ml)",
    description: "Naturally sparkling mineral water with a crisp, refreshing taste. Great palate cleanser between bites.",
    price: 100,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_MdzmPrrJ45zkKXk48qYn05GfV938Eq8dffk8CgQq3A&s=10",
    category: "beverages",
    labels: [],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 0, protein: 0, carbs: 0, fats: 0 }
  },
  {
    id: "bev-4",
    name: "Minute Maid Juice (400ml)",
    description: "Chilled Minute Maid fruit juice. Available in orange, mango, and mixed flavours.",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThwHJsyLpAbJjLOxNJ3vZvajtHKz3FQIdEv2XnNmqIjg&s",
    category: "beverages",
    labels: ["Popular"],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 180, protein: 1, carbs: 44, fats: 0 }
  },
  {
    id: "bev-5",
    name: "Minute Maid Juice (1L)",
    description: "1-litre Minute Maid fruit juice. Perfect to share with the family or the whole table.",
    price: 180,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlpYPgwXfU5POoAH7n18tio8fdWj5efjYQUGtdgSJphw&s=10",
    category: "beverages",
    labels: [],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 440, protein: 2, carbs: 110, fats: 0 }
  },
  {
    id: "bev-6",
    name: "Soda (300ml)",
    description: "Ice-cold soda — Coca-Cola, Fanta, Sprite, or Stoney. Classic companion to any choma.",
    price: 60,
    image: SODA_IMG,
    category: "beverages",
    labels: ["Popular"],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 90, protein: 0, carbs: 24, fats: 0 }
  },
  {
    id: "bev-7",
    name: "Soda (500ml)",
    description: "Large ice-cold soda. Dine-in price. Bigger and colder — the choma experience is incomplete without it.",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVh7IvruAH3gwgr3QlISo22mJWteIUlNru_sIG_JTOlA&s=10",
    category: "beverages",
    labels: ["Popular"],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 140, protein: 0, carbs: 39, fats: 0 }
  },
  {
    id: "bev-8",
    name: "Soda (1L) Takeaway",
    description: "Takeaway soda with seal. Take the refreshment with you wherever you go.",
    price: 200,
    image: "https://www.liquid.co.ke/products/details/QX3iKUweL7KBPLBpzV98",
    category: "beverages",
    labels: ["Takeaway"],
    prepTime: "1 min",
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 140, protein: 0, carbs: 39, fats: 0 }
  },

  // ═══════════════════════════════════════════════
  // PLAIN DISHES
  // ═══════════════════════════════════════════════
  {
    id: "pl-1",
    name: "Ugali",
    description: "Stone-ground white maize ugali — firm, hot, and freshly made. The foundation of any proper Kenyan meal.",
    price: 50,
    image: UGALI_IMG,
    category: "plains",
    labels: ["Popular", "Vegetarian"],
    prepTime: "10 mins",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 320, protein: 6, carbs: 72, fats: 2 }
  },
  {
    id: "pl-2",
    name: "Chapati",
    description: "Freshly made Kenyan chapati — soft, slightly flaky, and perfectly layered. Made fresh throughout the day.",
    price: 30,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFwgyb3uf-0ZceZu9OWcGW40IUFeCj-IXUeregm0cYwn8IZlCSZbpLfSEe&s=10",
    category: "plains",
    labels: ["Popular", "Vegetarian"],
    prepTime: "2 mins",
    dietary: ["Vegetarian"],
    available: true,
    nutrition: { calories: 180, protein: 5, carbs: 32, fats: 5 }
  },
  {
    id: "pl-3",
    name: "Rice Plain",
    description: "Long-grain white rice, fluffy and perfectly cooked. A clean, neutral base for any stew or curry.",
    price: 100,
    image: RICE_IMG,
    category: "plains",
    labels: ["Vegetarian"],
    prepTime: "15 mins",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 340, protein: 7, carbs: 75, fats: 1 }
  },
  {
    id: "pl-4",
    name: "Vegetable Rice",
    description: "Fluffy rice tossed with fresh seasonal vegetables. Light, flavourful, and comforting.",
    price: 150,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGBCfwwqz0UkXkEduApG2Z9lueTKQVvWhgixXS7Us2bw&s=10",
    category: "plains",
    labels: ["Vegetarian"],
    prepTime: "15 mins",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 380, protein: 9, carbs: 78, fats: 3 }
  },
  {
    id: "pl-5",
    name: "Mukimo (Green)",
    description: "Classic Kenyan mukimo — mashed potato, peas, and maize with fresh greens. Hearty and deeply satisfying.",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3u5WMPnnMXr4ljwsO-IzUqI1Thed9dtU1EEtp618SIg&s=10",
    category: "plains",
    labels: ["Vegetarian"],
    prepTime: "10 mins",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 290, protein: 8, carbs: 60, fats: 4 }
  },
  {
    id: "pl-6",
    name: "Chips Plain",
    description: "Golden, crispy, perfectly salted fries. Freshly fried for every order — not reheated.",
    price: 150,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxN4doKg_bWcf9KcY99nHFmPCygr4wLh4o5LT_6dc36g&s=10",
    category: "plains",
    labels: ["Popular", "Vegetarian"],
    prepTime: "10-12 mins",
    dietary: ["Vegetarian", "Vegan"],
    available: true,
    nutrition: { calories: 365, protein: 4, carbs: 48, fats: 17 }
  },
  {
    id: "pl-7",
    name: "Chips Masala",
    description: "Crispy fries tossed in a bold spice blend — cumin, coriander, chili, and secret house masala.",
    price: 180,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdh8aCC4Ej3YOpuqkBLXuuaZSJMVlBElHGSFqL-8ilvg&s=10",
    category: "plains",
    labels: ["Popular", "Vegetarian"],
    prepTime: "12-15 mins",
    dietary: ["Vegetarian", "Vegan"],
    available: true,
    nutrition: { calories: 395, protein: 5, carbs: 50, fats: 19 }
  },
  {
    id: "pl-8",
    name: "Chips Vuruga",
    description: "NEW — Our signature street snack. Fries tossed with kachumbari, chilli sauce, and secret vuruga seasoning.",
    price: 400,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVP34QYdgJXehCvLiuLoo9U2v0l-_-D2KCXwqFyTF_9g&s=10",
    category: "plains",
    labels: ["New", "Popular", "Vegetarian"],
    prepTime: "12-15 mins",
    dietary: ["Vegetarian"],
    available: true,
    nutrition: { calories: 420, protein: 6, carbs: 55, fats: 20 }
  },
  {
    id: "pl-9",
    name: "Pilau Plain",
    description: "Fragrant long-grain pilau rice cooked with whole spices — cardamom, cloves, cinnamon, and black pepper.",
    price: 200,
    image: "https://static.wixstatic.com/media/f59843_aea364c28a6443fe96980dbdb1c3fcd3~mv2.jpg/v1/fill/w_629,h_751,al_c,q_85/f59843_aea364c28a6443fe96980dbdb1c3fcd3~mv2.jpg",
    category: "plains",
    labels: ["Popular", "Vegetarian"],
    prepTime: "20 mins",
    dietary: ["Vegetarian", "Gluten-Free"],
    available: true,
    nutrition: { calories: 410, protein: 8, carbs: 82, fats: 6 }
  },
  {
    id: "pl-10",
    name: "Kachumbari",
    description: "Fresh Kenyan salad — diced tomatoes, onions, coriander, and fresh chilli. Bright, tangy, essential with choma.",
    price: 50,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-oHkiM87PHUhYQ0AdGlAcz8P8Ts0pLfLkAFy6z7A9bQ&s=10",
    category: "plains",
    labels: ["Vegetarian"],
    prepTime: "3 mins",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 45, protein: 2, carbs: 10, fats: 0 }
  },
  {
    id: "pl-11",
    name: "Cabbage",
    description: "Lightly cooked fresh cabbage seasoned with salt and a hint of spice. A clean side for any grilled meat.",
    price: 50,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_GV9JkrgVrDCwlff73Ez_8LUlulR56O7ajBq9KKTLMw6DgD-a8SRwojsD&s=10",
    category: "plains",
    labels: ["Vegetarian"],
    prepTime: "5 mins",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 35, protein: 2, carbs: 8, fats: 0 }
  },
  {
    id: "pl-12",
    name: "Greens (Kienyeji)",
    description: "Locally grown, sauteed Kenyan sukuma wiki greens. Fresh, nutritious, and full of flavour.",
    price: 50,
    image: "https://divdishes.com/wp-content/uploads/2024/02/Sauteed-Kale-Vegetable.jpg",
    category: "plains",
    labels: ["Vegetarian"],
    prepTime: "5 mins",
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
    nutrition: { calories: 30, protein: 3, carbs: 5, fats: 0 }
  },

  // ═══════════════════════════════════════════════
  // BEEF SPECIALTIES
  // ═══════════════════════════════════════════════
  {
    id: "bf-1",
    name: "Beef Choma (Quarter ¼)",
    description: "250g of beef grilled over real charcoal. Smoky, tender, and served with kachumbari. A classic quarter portion.",
    price: 250,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt80KdmNEUH0_aLK2_bzasU5_q993GZWIHAT3YG-Y9SQ&s=10",
    category: "beef",
    labels: ["Popular"],
    prepTime: "20-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 320, protein: 30, carbs: 1, fats: 22 }
  },
  {
    id: "bf-2",
    name: "Beef Wet Fry (Quarter ¼)",
    description: "Tender beef braised in a rich tomato-onion-herb gravy. Quarter portion. Best eaten with ugali or rice.",
    price: 250,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTNwvf854AoK_AlzYv9Ss3LAacrNStreiUZ3Edp3Pp2aTxbEdmEk3tZhM&s=10",
    category: "beef",
    labels: ["Popular"],
    prepTime: "5-12 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 290, protein: 28, carbs: 8, fats: 16 }
  },
  {
    id: "bf-3",
    name: "Beef Dry Fry (Quarter ¼)",
    description: "Beef pieces fried until caramelised and crispy on the outside. Bold, intensely seasoned, no sauce.",
    price: 250,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJytCM2MT7_UtGxOvPJlOfL_kryzX9E4K_4TEXHG4bSMtmU2c4OAsY4Lub&s=10",
    category: "beef",
    labels: [],
    prepTime: "15-20 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 310, protein: 29, carbs: 2, fats: 20 }
  },
  {
    id: "bf-4",
    name: "Beef Chemsha (Quarter ¼)",
    description: "Beef simmered low and slow in seasoned broth until fall-apart tender. Deep flavour, pure comfort.",
    price: 250,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSozuf82rWAswVY92yBlldio7oyUTvLYOUWKgcmMLtCdw&s=10",
    category: "beef",
    labels: [],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 280, protein: 27, carbs: 3, fats: 18 }
  },
  {
    id: "bf-5",
    name: "Beef Choma (Half ½)",
    description: "500g of beef grilled over open charcoal fire. Generous half-kilo — smoky, juicy, unforgettable.",
    price: 500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRT5zh9wJbnX-ociEiLysVkjUNWM56tu77T13Rf8j0CQ&s=10",
    category: "beef",
    labels: ["Popular"],
    prepTime: "25-35 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 640, protein: 60, carbs: 2, fats: 44 }
  },
  {
    id: "bf-6",
    name: "Beef Wet Fry (Half ½)",
    description: "500g of beef in rich tomato-onion gravy. Enough to share or to satisfy a serious appetite.",
    price: 500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoV4DTJuTXiu1AqzhCmPTGbeNos3GgIi-G6n8GzI_ghw&s=10",
    category: "beef",
    labels: ["Popular"],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 580, protein: 56, carbs: 16, fats: 32 }
  },
  {
    id: "bf-7",
    name: "Beef Dry Fry (Half ½)",
    description: "500g of boldly seasoned, caramelised beef. Crispy outside, juicy inside. Pure protein.",
    price: 500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS61erlDYO_-6mM0_nDwSrhDYJrBWiRV-LOHk4ynw92mQ&s=10",
    category: "beef",
    labels: [],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 620, protein: 58, carbs: 4, fats: 40 }
  },
  {
    id: "bf-8",
    name: "Beef Choma (1kg Full)",
    description: "Full kilogram of charcoal-grilled beef. For the serious meat lover or a table of 2-3. Smoky, tender, legendary.",
    price: 1000,
    image: CHOMA_IMG,
    category: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRT5zh9wJbnX-ociEiLysVkjUNWM56tu77T13Rf8j0CQ&s=10",
    labels: ["Popular", "Group"],
    prepTime: "35-45 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 1280, protein: 120, carbs: 4, fats: 88 }
  },
  {
    id: "bf-9",
    name: "Beef Wet Fry (1kg Full)",
    description: "One full kilogram of beef in rich, spiced tomato gravy. Feeds 3-4 comfortably.",
    price: 1000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9QdMIDnmlKk9kgI-oXTVktqmmVgC3jylzN6GZQ9yrnd_YdGKZBKbbIxgO&s=10",
    category: "beef",
    labels: ["Group"],
    prepTime: "30-40 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 1160, protein: 112, carbs: 32, fats: 64 }
  },

  // ═══════════════════════════════════════════════
  // GOAT SPECIALTIES (MBUZI)
  // ═══════════════════════════════════════════════
  // {
  //   id: "gt-1",
  //   name: "Mbuzi Choma (Quarter ¼)",
  //   description: "250g of freshly slaughtered goat, grilled over open charcoal. Signature Dallas Grill flavour. Rich and juicy.",
  //   price: 300,
  //   image: CHOMA_IMG,
  //   category: "goat",
  //   labels: ["Popular", "Signature"],
  //   prepTime: "25-35 mins",
  //   dietary: ["High Protein", "Gluten-Free"],
  //   available: true,
  //   nutrition: { calories: 290, protein: 28, carbs: 1, fats: 20 }
  // },
  {
    id: "gt-2",
    name: "Mbuzi Wet Fry (Quarter ¼)",
    description: "Tender goat in a deep tomato-onion stew. Slow-cooked flavour, quarter portion.",
    price: 300,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSENa8WicX6PLyVBHcGQldt_shq-jgtBS6ZW2gv-KOsHA&s=10",
    category: "goat",
    labels: [],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 270, protein: 26, carbs: 7, fats: 16 }
  },
  {
    id: "gt-3",
    name: "Mbuzi Dry Fry (Quarter ¼)",
    description: "Caramelised goat pieces seasoned with bold dry rub. Crispy edges, flavour-packed.",
    price: 300,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvEVRg2R95DxVD87ecj0OuZIFsmchWQPjamGDnfDxiwg&s=10",
    category: "goat",
    labels: [],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 285, protein: 27, carbs: 1, fats: 19 }
  },
  {
    id: "gt-4",
    name: "Mbuzi Tumbukiza (Quarter ¼)",
    description: "Goat slowly simmered in spiced broth — the bone-in, fall-apart classic. Deep, rich, unmistakably Kenyan.",
    price: 300,
    image: COMBO_IMG,
    category: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUnce4ckXtGkKxOk5VlqsW-ZZz0I4V9OMWGin-v2o1Cg&s=10",
    labels: ["Signature"],
    prepTime: "25-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 260, protein: 25, carbs: 3, fats: 17 }
  },
  {
    id: "gt-5",
    name: "Mbuzi Choma (Half ½)",
    description: "500g of the finest goat choma in Kiambu. Real charcoal, real fire, zero shortcuts.",
    price: 600,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmzEZ0HYoAR2zIh6uvjKgmWiS1qyS708iJmQvztjRY3g&s=10",
    category: "goat",
    labels: ["Popular", "Signature"],
    prepTime: "30-40 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 580, protein: 56, carbs: 2, fats: 40 }
  },
  {
    id: "gt-6",
    name: "Mbuzi Wet Fry (Half ½)",
    description: "600g of goat braised in signature tomato-herb sauce. Rich, satisfying, pair with ugali.",
    price: 600,
    image: WETFRY_IMG,
    category: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh0NboX6ZMdD1joWwlnNTLSi5-kvQfTD7T2hUyCd90Jw&s=10",
    labels: ["Popular"],
    prepTime: "25-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 540, protein: 52, carbs: 14, fats: 32 }
  },
  {
    id: "gt-7",
    name: "Mbuzi Dry Fry (Half ½)",
    description: "500g of boldly fried goat — caramelised, crispy, deeply seasoned. Pairs well with kachumbari.",
    price: 600,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXjWX4BZgU4Jbp2rdqVxeMb1482iNShpF3PxsoDmGSuA&s=10",
    category: "goat",
    labels: [],
    prepTime: "25-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 570, protein: 54, carbs: 2, fats: 38 }
  },
  {
    id: "gt-8",
    name: "Mbuzi Choma (1kg Full)",
    description: "A full kilogram of Dallas Grill's legendary goat choma. The one that keeps Kiambu coming back.",
    price: 1200,
    image: CHOMA_IMG,
    category: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmzEZ0HYoAR2zIh6uvjKgmWiS1qyS708iJmQvztjRY3g&s=10",
    labels: ["Popular", "Signature", "Group"],
    prepTime: "40-50 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 1160, protein: 112, carbs: 4, fats: 80 }
  },
  {
    id: "gt-9",
    name: "Mbuzi Tumbukiza (1kg Full)",
    description: "Full kilo of slow-simmered goat tumbukiza. Bone-in, falling off the bone. Order in advance.",
    price: 1200,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRugdtNBPvc24Z2TAImU8OZqSGjkUzRYSZT5BdOt3ChO2zX8EUx-EJ55Ytz&s=10",
    category: "goat",
    labels: ["Signature", "Group"],
    prepTime: "50-60 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 1040, protein: 100, carbs: 12, fats: 68 }
  },

  // ═══════════════════════════════════════════════
  
  // ═══════════════════════════════════════════════
  // CHICKEN
  // ═══════════════════════════════════════════════
  {
    id: "ck-1",
    name: "Kienyeji Wet Fry (Quarter ¼)",
    description: "Free-range village chicken in a rich tomato-herb stew. Quarter portion — deep flavour, tender meat.",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgskbMYZKRvKlNP_kspQ6-b0a-HQLQVJ2iVZsnrluucg&s=10",
    category: "chicken",
    labels: ["Popular", "Kienyeji"],
    prepTime: "20-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 340, protein: 32, carbs: 7, fats: 20 }
  },
  {
    id: "ck-2",
    name: "Kienyeji Dry Fry (Quarter ¼)",
    description: "Crispy quarter of village chicken, boldly spiced and fried till golden. The true free-range flavour.",
    price: 350,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShAdINHi6uzKi7jkA8fS2VKWjLWnI0avbvJdcj69E_iA&s=10",
    category: "chicken",
    labels: ["Kienyeji"],
    prepTime: "20-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 360, protein: 34, carbs: 2, fats: 22 }
  },
  {
    id: "ck-3",
    name: "Kienyeji Wet Fry (Half ½)",
    description: "Half a free-range kienyeji chicken in tomato-herb stew. Rich, deep flavour unlike any broiler.",
    price: 700,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIKxMhwKGi0QBvvCotS5MLLqpXARHtmYmmuB6n0MQN1g&s=10",
    category: "chicken",
    labels: ["Popular", "Signature", "Kienyeji"],
    prepTime: "30-40 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 680, protein: 64, carbs: 14, fats: 40 }
  },
  {
    id: "ck-4",
    name: "Kienyeji Full (1.4kg)",
    description: "A whole free-range village chicken. Real taste, real texture. Slow-raised, freshly prepared. The best in Kiambu.",
    price: 1400,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkP6vIi282tPAUrmCTlM1pdkuBBUmrfgArP7GXe3TKhA&s=10",
    category: "chicken",
    labels: ["Popular", "Signature", "Kienyeji", "Group"],
    prepTime: "45-55 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 1360, protein: 128, carbs: 4, fats: 88 }
  },
  {
    id: "ck-5",
    name: "Broiler Wet Fry (Quarter ¼)",
    description: "Tender broiler quarter in savoury tomato-onion gravy. Juicy, satisfying, quick.",
    price: 250,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp7mqJfOXElw6qbKPU6XoBxYVHSRFlA_SGZ_yENozxnA&s=10",
    category: "chicken",
    labels: ["Popular"],
    prepTime: "15-20 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 290, protein: 28, carbs: 8, fats: 16 }
  },
  {
    id: "ck-6",
    name: "Broiler Dry Fry (Quarter ¼)",
    description: "Crispy, caramelised broiler quarter. Boldly seasoned, golden outside, juicy inside.",
    price: 250,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSiEQLorq602pk9dfQVEuZTRBWqCr6eDB2OeDIXwI3LQ&s=10",
    category: "chicken",
    labels: [],
    prepTime: "15-20 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 310, protein: 29, carbs: 2, fats: 20 }
  },
  {
    id: "ck-7",
    name: "Broiler Wet Fry (Half ½)",
    description: "Half broiler in savoury tomato stew. Enough for a hearty meal — pair with ugali or chapati.",
    price: 500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTbIge1LvVVatnT5GJwO8iDUHgb6fNBPP-lZMK4ywaymbKx2whg4GdPt5H&s=10",
    category: "chicken",
    labels: ["Popular"],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 580, protein: 56, carbs: 16, fats: 32 }
  },
  {
    id: "ck-8",
    name: "Broiler Full (1kg)",
    description: "Whole broiler chicken cooked your way — wet fry or dry fry. Great value, feeds 3-4.",
    price: 1000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpqerHtLOIoFVE-FPurZKlmtnatlRQfpNuxtMJoEODSA&s=10",
    category: "chicken",
    labels: ["Group"],
    prepTime: "10-40 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 1160, protein: 112, carbs: 4, fats: 72 }
  },
  {
    id: "ck-9",
    name: "Chips Kuku (Quarter)",
    description: "The street legend. Broiler quarter served with a generous portion of crispy chips. Pure Kenyan comfort.",
    price: 400,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBkPUVOdCKgrDrCxn-JoMMSFV19ZNZDdiHh67rwZBMDA&s=10",
    category: "chicken",
    labels: ["Popular"],
    prepTime: "15-20 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 650, protein: 30, carbs: 50, fats: 34 }
  },

  // ═══════════════════════════════════════════════
  // FISH SPECIALTIES
  // ═══════════════════════════════════════════════
  {
    id: "fs-1",
    name: "Tilapia Size 3 (Dry Fry)",
    description: "Size 3 whole Nile tilapia, fried till the skin is golden and crispy. Clean, fresh fish, no shortcuts.",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBPr7JO8xxekkN0c1cDgEQb6HEeVJjxIY-6OaOFpznFg&s=10",
    category: "fish",
    labels: [],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 320, protein: 38, carbs: 2, fats: 18 }
  },
  {
    id: "fs-2",
    name: "Tilapia Size 3 (Wet Fry)",
    description: "Size 3 tilapia braised in a rich tomato-onion-herb sauce. Tender, flaky, deeply flavoured.",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9z_03xbNfOFGD2lowjk1RcJggDx6hKjpg3O1k63n9tQ&s=10",
    category: "fish",
    labels: ["Popular"],
    prepTime: "20-25 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 300, protein: 36, carbs: 8, fats: 14 }
  },
  {
    id: "fs-3",
    name: "Tilapia Size 4 (Dry Fry)",
    description: "Size 4 tilapia — crispy, golden, perfectly seasoned. A step up in size, same unbeatable freshness.",
    price: 400,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6UktWRAkHrw3Ntf5t3wkn6hb4Q4AimOvJfIX5RLCS5Q&s=10",
    category: "fish",
    labels: ["Popular"],
    prepTime: "25-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 380, protein: 46, carbs: 2, fats: 20 }
  },
  {
    id: "fs-4",
    name: "Tilapia Size 4 (Wet Fry)",
    description: "Size 4 tilapia braised in tomato-herb sauce. Flaky, tender, and deeply satisfying.",
    price: 400,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_zP5eZDcUZiyt1c7huqv8hqbDYfRW2blO-WKalyqaFg&s=10",
    category: "fish",
    labels: ["Popular"],
    prepTime: "25-30 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 360, protein: 44, carbs: 10, fats: 16 }
  },
  {
    id: "fs-5",
    name: "Tilapia Size 5 (Dry Fry)",
    description: "Large size 5 tilapia, fried to a crisp golden skin. Great for sharing or a serious appetite.",
    price: 500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHZTSsu3rpY15LztgbKibTXM2fiN0crsGQHTLZK1MmZQ&s=10",
    category: "fish",
    labels: ["Popular"],
    prepTime: "28-35 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 460, protein: 56, carbs: 2, fats: 24 }
  },
  {
    id: "fs-6",
    name: "Tilapia Size 5 (Wet Fry)",
    description: "Impressive size 5 tilapia in a tomato-onion sauce. The star of the table.",
    price: 500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgq213V-aR6RLgjPX-orXmgQr7uwvh_AbQ2CENvu-Weg&s=10",
    category: "fish",
    labels: [],
    prepTime: "28-35 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 440, protein: 54, carbs: 12, fats: 20 }
  },
  {
    id: "fs-7",
    name: "Tilapia Size 6 (Dry Fry)",
    description: "Our biggest tilapia — size 6, whole fish, golden crispy skin. Order ahead. Feeds 2-3 comfortably.",
    price: 600,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkP6vIi282tPAUrmCTlM1pdkuBBUmrfgArP7GXe3TKhA&s=10",
    category: "fish",
    labels: ["Group"],
    prepTime: "35-40 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 560, protein: 68, carbs: 2, fats: 28 }
  },
  {
    id: "fs-8",
    name: "Tilapia Size 6 (Wet Fry)",
    description: "The largest tilapia, braised in rich tomato sauce. A centrepiece dish for the table.",
    price: 600,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSiEQLorq602pk9dfQVEuZTRBWqCr6eDB2OeDIXwI3LQ&s=10",
    category: "fish",
    labels: ["Group"],
    prepTime: "35-40 mins",
    dietary: ["High Protein", "Gluten-Free"],
    available: true,
    nutrition: { calories: 540, protein: 66, carbs: 14, fats: 24 }
  },

  // ═══════════════════════════════════════════════
  // COMBOS
  // ═══════════════════════════════════════════════
  {
    id: "cb-1",
    name: "Beef Stew + Ugali (Quarter)",
    description: "A quarter of beef stew paired with freshly made ugali. The definitive Kenyan lunch. Hot, filling, satisfying.",
    price: 300,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3XaFpWtyeSRNv8IcvMbVuN65dxYUbxBmRIBUSpaodig&s=10",
    category: "combos",
    labels: ["Popular"],
    prepTime: "15-20 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 620, protein: 34, carbs: 76, fats: 18 }
  },
  {
    id: "cb-2",
    name: "Beef Stew + Chips (Quarter)",
    description: "Quarter beef stew with a generous serving of crispy chips. Comfort food in its truest form.",
    price: 400,
    image: COMBO_IMG,
    category: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5OdoKbHlBci6Z9tM6rAFKPoW4HSkVjcOaY1rpleG_lhIaXN0xGzPT_fyS&s=10",
    labels: ["Popular"],
    prepTime: "15-20 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 680, protein: 32, carbs: 68, fats: 30 }
  },
  {
    id: "cb-3",
    name: "Goat Stew + Ugali (Quarter)",
    description: "Quarter mbuzi stew with warm ugali. The classic Kiambu lunch that never disappoints.",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToeDe25dWT7nO_9GZIe7FUjjVHVU216apoohLXITLdnddlJZMkXVfYOJJO&s=10",
    category: "combos",
    labels: ["Popular"],
    prepTime: "15-20 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 590, protein: 32, carbs: 74, fats: 18 }
  },
  {
    id: "cb-4",
    name: "Goat Stew + Chips (Quarter)",
    description: "Rich mbuzi stew with golden crispy chips. A filling combo that hits every note.",
    price: 450,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_bTd2Xf1LlOtjHq1df2U9Tqs17jCMWHwlv7SeSk7NSg&s=10",
    category: "combos",
    labels: [],
    prepTime: "15-20 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 660, protein: 34, carbs: 70, fats: 28 }
  },
  {
    id: "cb-5",
    name: "Kienyeji + Ugali (Quarter)",
    description: "Village chicken with ugali — the gold standard Kenyan combo. Simple, soulful, and deeply satisfying.",
    price: 400,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToBZ5SrEcZmSvHzjPGa9HOc8rViOnK7p34GNyAEZxjqeUnQxM1qEnicyM&s=10",
    category: "combos",
    labels: ["Popular"],
    prepTime: "20-25 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 650, protein: 36, carbs: 74, fats: 22 }
  },
  {
    id: "cb-6",
    name: "Chips Kuku + Chips",
    description: "Quarter broiler kuku with chips. The most ordered combo in Kiambu. You know why.",
    price: 400,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsSxeBWqG-jvQhFsTdDNEyHMUYNM7c_m9qJXCJa6ETrQ&s=10",
    category: "combos",
    labels: ["Popular"],
    prepTime: "15-20 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 680, protein: 30, carbs: 54, fats: 36 }
  },
  {
    id: "cb-7",
    name: "Fish + Ugali (Size 3)",
    description: "Size 3 tilapia with ugali and kachumbari. Fresh fish, real ugali. The lakeside meal, Kiambu-style.",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLF4ABUHH__ZTkwvmo41uz81539yOL9pVzavHD429OAQ&s=10",
    category: "combos",
    labels: ["Popular"],
    prepTime: "20-25 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 640, protein: 44, carbs: 76, fats: 18 }
  },
  {
    id: "cb-8",
    name: "Fish + Chips (Size 4)",
    description: "Size 4 tilapia with golden crispy chips and kachumbari. Fresh fish and fries — a crowd-pleaser.",
    price: 550,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1mDSNPG97CK4EMeFB7WbvJJIZr6n8fomuebNtq7Celw&s",
    category: "combos",
    labels: ["Popular"],
    prepTime: "25-30 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 750, protein: 50, carbs: 70, fats: 32 }
  },
  
  {
    id: "cb-10",
    name: "Chips Vuruga Beef",
    description: "The ultimate street combo. Crispy masala chips tossed with seasoned beef pieces and kachumbari. Bold flavours.",
    price: 400,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnA6tEiyCQmTwSAOnWoRaH5VkI-KbLS6N1JJ_Mq_CtnA8gbLi65MEO9EBC&s=10",
    category: "combos",
    labels: ["Popular", "New"],
    prepTime: "15-20 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 640, protein: 28, carbs: 60, fats: 34 }
  },

  // ═══════════════════════════════════════════════
  // PLATTERS & SHARING
  // ═══════════════════════════════════════════════
  {
    id: "pt-1",
    name: "Platter for Two",
    description: "Quarter kg Beef Choma, quarter Chicken (Choma or Fried), 1 Ugali, Kachumbari, mukimo, sausage, chapati, chips. The perfect date-night spread.",
    price: 1800,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrn24Yat3rrCVMdmxgQVCj1UTPmelWOCAsCV8t6s0__kJ35p8_82jUEzU6&s=10",
    category: "platters",
    labels: ["Popular", "Sharing"],
    prepTime: "30-40 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 2200, protein: 168, carbs: 90, fats: 132 }
  },
  {
    id: "pt-2",
    name: "Platter for three/four",
    description: "Half Mbuzi & goat (Choma or Fried), half Chicken broiler, Ugali, 2 Chapatis, Mukimo, Pilau,sausages,1 shawarma, Greens, Kachumbari, Chips. Feeds three to four comfortably.",
    price: 3500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaKFhVTRjk8XjN8LDGWuR45rD1I8gotT4PUBTAq_kgnBglwWVKt8l2EaM&s=10",
    category: "platters",
    labels: ["Popular", "Sharing", "Signature"],
    prepTime: "30-40 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 3600, protein: 285, carbs: 130, fats: 214 }
  },
  {
    id: "pt-3",
    name: "Family Platter King 1",
    description: "half Mbuzi & Beef (Choma or Fried), half Chicken, 2 Chips, Mukimo, Ugali, 4 Samosas, Kachumbari, 4 Sausages, 2 Chapatis, Pilau, Shawarma, 2 samosa, wet fry beef. Feeds 5-6. The Dallas experience.",
    price: 4500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPZiAMQc5zqQUIlxPBuirSL13VkbRshiq41RTKnrS1qQ&s=10",
    category: "platters",
    labels: ["Popular", "Signature", "Group"],
    prepTime: "50-60 mins",
    dietary: ["High Protein"],
    available: true,
    nutrition: { calories: 4800, protein: 380, carbs: 180, fats: 290 }
  },
];


// ─── Reusable Add-ons ─────────────────────────────────────────
const GRILL_ADDONS = [
  { name: "Kachumbari", price: 50 },
  { name: "Chapati", price: 30 },
  { name: "Ugali", price: 50 },
];

const PLATTER_ADDONS = [
  { name: "Extra Plates", price: 0 },
  { name: "Soda (1L)", price: 150 },
  { name: "Extra Kachumbari", price: 100 },
];

const BITES_ADDONS = [
  { name: "Extra Sauce", price: 50 },
  { name: "Chips", price: 150 },
];

const BREAKFAST_ADDONS = [
  { name: "Extra Egg", price: 50 },
  { name: "Extra Toast", price: 30 },
];

// ─── Bulk Apply Customizations ────────────────────────────────
defaultMenuItems.forEach(item => {
  const meatCategories = ['beef', 'goat', 'pork', 'chicken', 'fish'];

  if (meatCategories.includes(item.category)) {
    item.hasSpiceLevel = true;
    item.addOns = GRILL_ADDONS;
  } else if (item.category === 'platters') {
    item.addOns = PLATTER_ADDONS;
  } else if (item.category === 'bites') {
    item.addOns = BITES_ADDONS;
  } else if (item.category === 'breakfast') {
    item.addOns = BREAKFAST_ADDONS;
  }
});

export const galleryImages = [
  "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1080&q=80",
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1080&q=80",
  "https://images.unsplash.com/photo-1598103442097-8b74394b95c1?auto=format&fit=crop&w=1080&q=80",
  "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1080&q=80",
  "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1080&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1080&q=80",
];
