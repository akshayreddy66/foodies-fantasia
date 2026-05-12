// Mock food data for Foodies Fantasia
import masalaDosa from "@/assets/food/masala-dosa.jpg";
import chickenBiryani from "@/assets/food/chicken-biryani.jpg";
import mangoLassi from "@/assets/food/mango-lassi.jpg";
import gulabJamun from "@/assets/food/gulab-jamun.jpg";
import idliSambar from "@/assets/food/idli-sambar.jpg";
import vegBiryani from "@/assets/food/veg-biryani.jpg";
import watermelonJuice from "@/assets/food/watermelon-juice.jpg";
import rasmalai from "@/assets/food/rasmalai.jpg";
import meduVada from "@/assets/food/medu-vada.jpg";
import muttonBiryani from "@/assets/food/mutton-biryani.jpg";
import orangeJuice from "@/assets/food/orange-juice.jpg";
import jalebi from "@/assets/food/jalebi.jpg";
import uttapam from "@/assets/food/uttapam.jpg";
import sugarcaneJuice from "@/assets/food/sugarcane-juice.jpg";
import mysorePak from "@/assets/food/mysore-pak.jpg";
import pongal from "@/assets/food/pongal.jpg";

export type Category = "Tiffins" | "Biryani" | "Juice" | "Sweet";

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  category: Category;
  price: number;
  rating: number;
  image: string;
  isPopular?: boolean;
  isSpecialOffer?: boolean;
  discount?: number;
}

export const categories: { name: Category; icon: string; color: string }[] = [
  { name: "Tiffins", icon: "🥘", color: "bg-amber-100" },
  { name: "Biryani", icon: "🍚", color: "bg-orange-100" },
  { name: "Juice", icon: "🥤", color: "bg-green-100" },
  { name: "Sweet", icon: "🍬", color: "bg-pink-100" },
];

export const foodItems: FoodItem[] = [
  {
    id: "1",
    name: "Masala Dosa",
    description: "Crispy golden crepe made from fermented rice and lentil batter, stuffed with a spiced potato filling. Served with coconut chutney and tangy sambar. A beloved South Indian classic that's perfect for breakfast or any time of day.",
    shortDescription: "Crispy crepe with spiced potato filling",
    category: "Tiffins",
    price: 89,
    rating: 4.5,
    image: masalaDosa,
    isPopular: true,
  },
  {
    id: "2",
    name: "Chicken Biryani",
    description: "Aromatic Hyderabadi-style chicken biryani cooked with fragrant basmati rice, tender chicken pieces marinated in yogurt and spices, layered and slow-cooked to perfection. Garnished with fried onions, mint, and served with raita.",
    shortDescription: "Hyderabadi style aromatic rice with chicken",
    category: "Biryani",
    price: 249,
    rating: 4.8,
    image: chickenBiryani,
    isPopular: true,
    isSpecialOffer: true,
    discount: 15,
  },
  {
    id: "3",
    name: "Mango Lassi",
    description: "A refreshing yogurt-based drink blended with ripe Alphonso mangoes, a hint of cardamom, and a touch of sugar. Creamy, sweet, and utterly satisfying — the perfect tropical cooldown.",
    shortDescription: "Creamy yogurt drink with Alphonso mango",
    category: "Juice",
    price: 79,
    rating: 4.6,
    image: mangoLassi,
    isPopular: true,
  },
  {
    id: "4",
    name: "Gulab Jamun",
    description: "Soft, spongy milk-solid dumplings deep-fried to golden perfection and soaked in rose-scented sugar syrup. These melt-in-your-mouth treats are the ultimate Indian dessert indulgence. Served warm (4 pieces).",
    shortDescription: "Rose-scented milk dumplings in syrup",
    category: "Sweet",
    price: 99,
    rating: 4.7,
    image: gulabJamun,
    isPopular: true,
  },
  {
    id: "5",
    name: "Idli Sambar",
    description: "Fluffy steamed rice cakes served with piping hot sambar and an assortment of chutneys. Light, nutritious, and easy to digest — the quintessential South Indian breakfast that's loved across India.",
    shortDescription: "Steamed rice cakes with lentil soup",
    category: "Tiffins",
    price: 69,
    rating: 4.3,
    image: idliSambar,
  },
  {
    id: "6",
    name: "Veg Biryani",
    description: "A fragrant medley of basmati rice cooked with seasonal vegetables, aromatic spices, saffron, and fresh herbs. Each grain is infused with rich flavors, making this vegetarian biryani a feast for the senses.",
    shortDescription: "Fragrant rice with seasonal vegetables",
    category: "Biryani",
    price: 189,
    rating: 4.4,
    image: vegBiryani,
    isSpecialOffer: true,
    discount: 10,
  },
  {
    id: "7",
    name: "Watermelon Juice",
    description: "Freshly extracted watermelon juice served ice-cold with a sprig of mint. No added sugar, no preservatives — just pure, refreshing hydration with natural sweetness. Perfect for beating the summer heat.",
    shortDescription: "Fresh ice-cold watermelon with mint",
    category: "Juice",
    price: 59,
    rating: 4.2,
    image: watermelonJuice,
  },
  {
    id: "8",
    name: "Rasmalai",
    description: "Delicate cottage cheese patties soaked in thickened, sweetened milk flavored with cardamom and saffron. Garnished with crushed pistachios and almonds. A royal Bengali dessert that's light yet luxurious.",
    shortDescription: "Cottage cheese in saffron milk",
    category: "Sweet",
    price: 129,
    rating: 4.8,
    image: rasmalai,
    isPopular: true,
  },
  {
    id: "9",
    name: "Medu Vada",
    description: "Crispy on the outside, soft and fluffy inside — these savory lentil doughnuts are a South Indian staple. Made from urad dal batter, deep-fried and served with coconut chutney and sambar.",
    shortDescription: "Crispy lentil doughnuts with chutney",
    category: "Tiffins",
    price: 59,
    rating: 4.1,
    image: meduVada,
  },
  {
    id: "10",
    name: "Mutton Biryani",
    description: "Rich and flavorful mutton biryani with tender, fall-off-the-bone meat pieces layered with fragrant basmati rice, whole spices, and caramelized onions. Slow-cooked in a sealed pot for maximum flavor. Served with boiled egg and raita.",
    shortDescription: "Slow-cooked mutton with fragrant rice",
    category: "Biryani",
    price: 329,
    rating: 4.9,
    image: muttonBiryani,
    isPopular: true,
    isSpecialOffer: true,
    discount: 20,
  },
  {
    id: "11",
    name: "Fresh Orange Juice",
    description: "Freshly squeezed orange juice made from sweet, juicy oranges. Packed with Vitamin C, no added sugar or preservatives. A zesty, invigorating drink that brightens your day.",
    shortDescription: "Freshly squeezed with no added sugar",
    category: "Juice",
    price: 69,
    rating: 4.3,
    image: orangeJuice,
  },
  {
    id: "12",
    name: "Jalebi",
    description: "Crispy, golden spirals of fermented batter deep-fried and soaked in saffron-infused sugar syrup. These iconic Indian sweets are crunchy on the outside, syrupy inside, and absolutely addictive.",
    shortDescription: "Crispy saffron-soaked golden spirals",
    category: "Sweet",
    price: 79,
    rating: 4.5,
    image: jalebi,
    isSpecialOffer: true,
    discount: 10,
  },
  {
    id: "13",
    name: "Uttapam",
    description: "Thick, savory pancake made from fermented rice and lentil batter, topped with onions, tomatoes, and fresh vegetables. Cooked on a griddle until golden and crispy at the edges. Served with sambar and chutney.",
    shortDescription: "Savory pancake with vegetables",
    category: "Tiffins",
    price: 79,
    rating: 4.2,
    image: uttapam,
  },
  {
    id: "14",
    name: "Sugarcane Juice",
    description: "Freshly pressed sugarcane juice with a dash of lemon and ginger. Natural, energizing, and incredibly refreshing. A popular Indian street-side drink that's both delicious and nutritious.",
    shortDescription: "Fresh pressed with lemon and ginger",
    category: "Juice",
    price: 49,
    rating: 4.4,
    image: sugarcaneJuice,
  },
  {
    id: "15",
    name: "Mysore Pak",
    description: "A rich, melt-in-your-mouth sweet made from gram flour, ghee, and sugar. Originating from the royal kitchens of Mysore, this golden confection has a fudge-like texture that's irresistibly good.",
    shortDescription: "Royal golden gram flour fudge",
    category: "Sweet",
    price: 109,
    rating: 4.6,
    image: mysorePak,
  },
  {
    id: "16",
    name: "Pongal",
    description: "A comforting South Indian dish made from rice and moong dal, tempered with cumin, pepper, ginger, and curry leaves. Topped with roasted cashews and a generous drizzle of ghee. A hearty, wholesome breakfast.",
    shortDescription: "Rice and lentil dish with cashews",
    category: "Tiffins",
    price: 75,
    rating: 4.3,
    image: pongal,
  },
];

// Mock order data
export interface Order {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "Preparing" | "Out for Delivery" | "Delivered";
  date: string;
  deliveryAddress: string;
}

export const mockOrders: Order[] = [
  {
    id: "ORD-2024-001",
    items: [
      { name: "Chicken Biryani", quantity: 2, price: 249 },
      { name: "Mango Lassi", quantity: 2, price: 79 },
    ],
    total: 656,
    status: "Delivered",
    date: "2026-03-27",
    deliveryAddress: "123 MG Road, Bangalore",
  },
  {
    id: "ORD-2024-002",
    items: [
      { name: "Masala Dosa", quantity: 3, price: 89 },
      { name: "Gulab Jamun", quantity: 1, price: 99 },
    ],
    total: 366,
    status: "Out for Delivery",
    date: "2026-03-29",
    deliveryAddress: "456 Anna Salai, Chennai",
  },
  {
    id: "ORD-2024-003",
    items: [
      { name: "Mutton Biryani", quantity: 1, price: 329 },
      { name: "Rasmalai", quantity: 2, price: 129 },
      { name: "Watermelon Juice", quantity: 1, price: 59 },
    ],
    total: 646,
    status: "Preparing",
    date: "2026-03-29",
    deliveryAddress: "789 Jubilee Hills, Hyderabad",
  },
];
