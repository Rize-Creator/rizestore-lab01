import { useState, useMemo } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";

function App() {
  const products = [
    {
      id: 1,
      image: "https://assets.bonappetit.com/photos/5d1cb1880813410008e914fc/master/pass/Print-Summer-Smash-Burger.jpg",
      name: "Burger",
      description: "Juicy beef patty with lettuce, tomato and house sauce.",
      price: 129,
      rating: "4.8 ★",
      category: "Main",
    },
    {
      id: 2,
      image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Pizza-3007395.jpg",
      name: "Pizza",
      description: "Classic margherita with fresh basil and buffalo mozzarella.",
      price: 250,
      rating: "4.9 ★",
      category: "Main",
    },
    {
      id: 3,
      image: "https://www.recipetineats.com/tachyon/2022/09/Fries-with-rosemary-salt_1.jpg",
      name: "Crispy Fries",
      description: "Golden fries seasoned with sea salt.",
      price: 79,
      rating: "4.7 ★",
      category: "Sides",
    },
    {
      id: 4,
      image: "https://www.seriouseats.com/thmb/roWy6_ty7pfbvTQ4q2E9kXpyoMk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20260203-SEA-MatejaZviroticAndrijanic-MisoandCaramelWings-06-20efc21a24604633b0feb84a320f7801.jpg",
      name: "Chicken Wings",
      description: "Spicy buffalo wings with blue cheese dip.",
      price: 199,
      rating: "4.6 ★",
      category: "Main",
    },
    {
      id: 5,
      image: "https://playswellwithbutter.com/wp-content/uploads/2024/06/Charred-Sweet-Corn-Caesar-Salad-12.jpg",
      name: "Caesar Salad",
      description: "Crisp romaine with parmesan and creamy dressing.",
      price: 149,
      rating: "4.5 ★",
      category: "Salads",
    },
    {
      id: 6,
      image: "https://honest-food.net/wp-content/uploads/2012/07/classic-fish-and-chips-1200.jpg",
      name: "Fish & Chips",
      description: "Beer-battered fish and hand-cut chips.",
      price: 219,
      rating: "4.4 ★",
      category: "Main",
    },
    {
      id: 7,
      image: "https://www.recipeworkbook.com/wp-content/uploads/2021/09/onion-rings3-500x500.jpg",
      name: "Onion Rings",
      description: "Crispy beer-battered onion rings.",
      price: 89,
      rating: "4.3 ★",
      category: "Sides",
    },
    {
      id: 8,
      image: "https://www.modernhoney.com/wp-content/uploads/2024/01/Best-Chocolate-Cake-2-crop-scaled.jpg",
      name: "Chocolate Cake",
      description: "Rich chocolate layer cake with ganache.",
      price: 129,
      rating: "4.9 ★",
      category: "Desserts",
    },
    {
      id: 9,
      image: "https://images.squarespace-cdn.com/content/v1/5782fa212e69cfb0b30967f8/bf72d3fe-2efa-45b4-97d7-f1602192fbf3/Iced+Tea+with+lemon+Juice.jpeg",
      name: "Iced Tea",
      description: "Refreshing lemon iced tea.",
      price: 49,
      rating: "4.2 ★",
      category: "Drinks",
    },
    {
      id: 10,
      image: "https://www.tasteofhome.com/wp-content/uploads/2025/06/EXPS_TOHD25_106657_ChristineMa_3.jpg",
      name: "Veggie Wrap",
      description: "Grilled veggies wrapped in a soft tortilla.",
      price: 139,
      rating: "4.4 ★",
      category: "Main",
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], []);

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleCart = () => setCartOpen((o) => !o);

  const addToCart = (product, quantity) => {
    const existing = cart.find((c) => c.id === product.id);
    if (existing) {
      setCart((prev) => prev.map((it) => (it.id === product.id ? { ...it, quantity: it.quantity + quantity } : it)));
    } else {
      setCart((prev) => [...prev, { ...product, quantity }]);
    }
  };

  const increaseQty = (id) => setCart((prev) => prev.map((it) => (it.id === id ? { ...it, quantity: it.quantity + 1 } : it)));
  const decreaseQty = (id) => setCart((prev) => prev.map((it) => (it.id === id ? { ...it, quantity: Math.max(0, it.quantity - 1) } : it)).filter((it) => it.quantity > 0));
  const removeFromCart = (id) => setCart((prev) => prev.filter((it) => it.id !== id));

  const filtered = products.filter((p) => selectedCategory === "All" || p.category === selectedCategory);

  return (
    <div className="page">
      <Navbar
        storeName={"RizeStore"}
        cartQuantity={cartQuantity}
        onToggleCart={toggleCart}
        disabled={cartQuantity === 0}
      />

      <div className="page-body">
        <div className="filter-bar">
          {categories.map((cat) => (
            <button key={cat} className={selectedCategory === cat ? "active" : ""} onClick={() => setSelectedCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        <ProductList products={filtered} onAddToCart={addToCart} />

        <CartPanel open={cartOpen} cart={cart} onClose={toggleCart} onIncrease={increaseQty} onDecrease={decreaseQty} onRemove={removeFromCart} />
      </div>
    </div>
  );
}

export default App;