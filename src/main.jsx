import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownUp,
  ArrowRight,
  BadgePercent,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Flame,
  Heart,
  Home,
  Leaf,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  TicketPercent,
  Truck,
  UserRound,
  UtensilsCrossed,
  X,
} from "lucide-react";
import "./styles.css";

const photo = (id, width = 700) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const images = {
  pizza: photo("photo-1579751626657-72bc17010498"),
  burger: photo("photo-1568901346375-23c9450c58cd"),
  biryani: photo("photo-1563379091339-03b21ab4a4f8"),
  healthy: photo("photo-1512621776951-a57141f2eefd"),
  asian: photo("photo-1512058564366-18510be2db19"),
  dessert: photo("photo-1578985545062-69928b1d9587"),
  indian: photo("photo-1546833999-b9f581a1996d"),
  pasta: photo("photo-1473093295043-cdd812d0e601"),
};
const categories = [
  { name: "All", image: images.indian },
  { name: "Pizza", image: images.pizza },
  { name: "Burgers", image: images.burger },
  { name: "Biryani", image: images.biryani },
  { name: "Healthy", image: images.healthy },
  { name: "Asian", image: images.asian },
  { name: "Desserts", image: images.dessert },
  { name: "North Indian", image: images.indian },
];
const restaurants = [
  {
    id: 1,
    name: "Oven Story Pizza",
    category: "Pizza",
    cuisine: "Pizzas, Italian, Fast Food",
    image: images.pizza,
    rating: 4.5,
    time: 25,
    price: 250,
    offer: "50% OFF up to ₹100",
    tag: "Bestseller",
    veg: true,
  },
  {
    id: 2,
    name: "The Burger Club",
    category: "Burgers",
    cuisine: "Burgers, American, Beverages",
    image: images.burger,
    rating: 4.4,
    time: 20,
    price: 200,
    offer: "ITEMS AT ₹99",
    tag: "Popular near you",
    veg: false,
  },
  {
    id: 3,
    name: "Behrouz Biryani",
    category: "Biryani",
    cuisine: "Biryani, Mughlai, Kebabs",
    image: images.biryani,
    rating: 4.6,
    time: 30,
    price: 350,
    offer: "60% OFF up to ₹120",
    tag: "Top rated",
    veg: false,
  },
  {
    id: 4,
    name: "The Good Bowl",
    category: "Healthy",
    cuisine: "Healthy Food, Bowls, Salads",
    image: images.healthy,
    rating: 4.7,
    time: 20,
    price: 250,
    offer: "40% OFF up to ₹80",
    tag: "Guilt-free goodness",
    veg: true,
  },
  {
    id: 5,
    name: "Wok This Way",
    category: "Asian",
    cuisine: "Chinese, Asian, Noodles",
    image: images.asian,
    rating: 4.3,
    time: 25,
    price: 300,
    offer: "50% OFF up to ₹100",
    tag: "",
    veg: false,
  },
  {
    id: 6,
    name: "Sweet Truth",
    category: "Desserts",
    cuisine: "Desserts, Cakes, Ice Cream",
    image: images.dessert,
    rating: 4.6,
    time: 20,
    price: 200,
    offer: "BUY 1 GET 1 FREE",
    tag: "A little sweet escape",
    veg: true,
  },
  {
    id: 7,
    name: "Punjabi By Nature",
    category: "North Indian",
    cuisine: "North Indian, Curries, Breads",
    image: images.indian,
    rating: 4.5,
    time: 35,
    price: 400,
    offer: "30% OFF up to ₹150",
    tag: "",
    veg: false,
  },
  {
    id: 8,
    name: "Little Italy",
    category: "Pizza",
    cuisine: "Italian, Pasta, Wood-fired Pizza",
    image: images.pasta,
    rating: 4.8,
    time: 30,
    price: 450,
    offer: "FREE DELIVERY",
    tag: "Neighborhood favorite",
    veg: true,
  },
];
const menuNames = {
  Pizza: ["Margherita Classica", "Garden Fresh Pizza", "Pesto Alfredo Pasta"],
  Burgers: [
    "The Original Cheeseburger",
    "Crispy Veggie Burger",
    "Loaded Cheese Fries",
  ],
  Biryani: [
    "Royal Chicken Biryani",
    "Dum Subz Biryani",
    "Paneer Tikka Biryani",
  ],
  Healthy: [
    "Mediterranean Power Bowl",
    "Green Goddess Salad",
    "Roasted Paneer Bowl",
  ],
  Asian: [
    "Chilli Garlic Noodles",
    "Vegetable Fried Rice",
    "Crispy Chilli Paneer",
  ],
  Desserts: [
    "Belgian Chocolate Cake",
    "Classic New York Cheesecake",
    "Double Chocolate Brownie",
  ],
  "North Indian": ["Butter Chicken", "Dal Makhani", "Paneer Butter Masala"],
};
function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function App() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    rating: false,
    fast: false,
    veg: false,
    offers: false,
  });
  const [sort, setSort] = useState("recommended");
  const [favorites, setFavorites] = useState(() =>
    readStorage("crave-favorites", []),
  );
  const [cart, setCart] = useState(() => readStorage("crave-cart", []));
  const [modal, setModal] = useState(null);
  const [restaurant, setRestaurant] = useState(null);
  const [address, setAddress] = useState(() =>
    readStorage("crave-address", "Indiranagar, Bengaluru"),
  );
  const [addressDraft, setAddressDraft] = useState(address);
  const [savedOnly, setSavedOnly] = useState(false);
  const [toast, setToast] = useState("");
  const [coupon, setCoupon] = useState(false);
  const [order, setOrder] = useState(null);
  const [name, setName] = useState(() => readStorage("crave-name", ""));
  useEffect(() => {
    localStorage.setItem("crave-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("crave-favorites", JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    if (!modal) return;
    const previousFocus = document.activeElement;
    const handleKey = (event) => {
      if (event.key === "Escape") setModal(null);
      if (event.key === "Tab") {
        const elements = [
          ...document.querySelectorAll(
            '[role="dialog"] button, [role="dialog"] input, [role="dialog"] select',
          ),
        ].filter((element) => !element.disabled);
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    document.querySelector('[role="dialog"] button')?.focus();
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [modal]);
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const discount = coupon ? Math.min(100, Math.round(subtotal * 0.5)) : 0;
  const delivery = subtotal >= 499 || !subtotal ? 0 : 35;
  const total = subtotal - discount + delivery;
  const visible = restaurants
    .filter(
      (item) =>
        (category === "All" || item.category === category) &&
        `${item.name} ${item.cuisine} ${menuNames[item.category].join(" ")}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()) &&
        (!filters.rating || item.rating >= 4.5) &&
        (!filters.fast || item.time <= 25) &&
        (!filters.veg || item.veg) &&
        (!filters.offers || /50%|60%|BUY 1|₹99/.test(item.offer)) &&
        (!savedOnly || favorites.includes(item.id)),
    )
    .sort((first, second) =>
      sort === "rating"
        ? second.rating - first.rating
        : sort === "time"
          ? first.time - second.time
          : sort === "price"
            ? first.price - second.price
            : first.id - second.id,
    );
  function toggleFilter(key) {
    setFilters((current) => ({ ...current, [key]: !current[key] }));
  }
  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }
  function addItem(item) {
    setCart((current) =>
      current.some((entry) => entry.id === item.id)
        ? current.map((entry) =>
            entry.id === item.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry,
          )
        : [...current, { ...item, quantity: 1 }],
    );
    setToast(`${item.name} added to your cart`);
  }
  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }
  function reset() {
    setCategory("All");
    setQuery("");
    setSavedOnly(false);
    setFilters({ rating: false, fast: false, veg: false, offers: false });
  }
  function browse() {
    document
      .getElementById("restaurants")
      .scrollIntoView({ behavior: "smooth" });
  }
  function openMenu(item) {
    setRestaurant(item);
    setModal("menu");
  }
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="Crave home" onClick={reset}>
            <span className="brand-icon">
              <UtensilsCrossed size={21} strokeWidth={2.5} />
            </span>
            crave<span className="brand-dot">.</span>
          </a>
          <span className="header-divider" />
          <button
            className="location-button"
            onClick={() => {
              setAddressDraft(address);
              setModal("location");
            }}
          >
            <MapPin size={20} />
            <span>
              <small>Delivering to</small>
              <strong>{address}</strong>
            </span>
            <ChevronDown size={15} />
          </button>
          <label className="search-box">
            <Search size={19} />
            <input
              aria-label="Search restaurants or cuisines"
              placeholder="Search for restaurants or a dish"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
              }}
            />
            <span className="search-shortcut">⌕</span>
          </label>
          <nav className="desktop-nav" aria-label="Main navigation">
            <button onClick={() => setModal("offers")}>
              <BadgePercent size={20} />
              <span>Offers</span>
              <i />
            </button>
            <button onClick={() => setModal("account")}>
              <UserRound size={20} />
              <span>{name || "Sign in"}</span>
            </button>
          </nav>
          <button
            className="cart-button"
            onClick={() => setModal("cart")}
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingBag size={19} />
            <span>Cart</span>
            <b>{count}</b>
          </button>
        </div>
      </header>

      <main className="container">
        <div className="breadcrumb">
          <span>Home</span>
          <ChevronRight size={12} />
          <span>Bengaluru</span>
          <ChevronRight size={12} />
          <strong>Food delivery</strong>
        </div>
        <section className="hero" aria-label="Fresh food delivered">
          <img
            className="hero-image"
            src={photo("photo-1579751626657-72bc17010498", 1800)}
            alt="Freshly baked pizza with basil and tomatoes"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span /> A little hungry. A lot of possibilities.
            </div>
            <h1>
              Good food.
              <br />
              <span>Great mood.</span>
            </h1>
            <p>
              Your neighborhood favorites, delivered fresh.
              <br />
              Because every craving deserves a happy ending.
            </p>
            <button className="hero-button" onClick={browse}>
              Explore restaurants <ArrowRight size={17} />
            </button>
          </div>
          <div className="hero-sticker">
            <span>Made for your</span>
            <strong>cravings.</strong>
            <Sparkles size={20} />
          </div>
          <div className="hero-pagination">
            <span />
            <span />
            <span />
          </div>
        </section>

        <section className="benefits" aria-label="Delivery benefits">
          <div>
            <span className="benefit-icon">
              <Truck size={20} />
            </span>
            <span>
              <strong>Fresh to your doorstep</strong>
              <small>Good food. Zero detours.</small>
            </span>
          </div>
          <div>
            <span className="benefit-icon">
              <TicketPercent size={20} />
            </span>
            <span>
              <strong>A little extra on us</strong>
              <small>Offers that taste even better.</small>
            </span>
          </div>
          <div>
            <span className="benefit-icon">
              <UtensilsCrossed size={19} />
            </span>
            <span>
              <strong>Something for every craving</strong>
              <small>Local gems to all-time favorites.</small>
            </span>
          </div>
        </section>

        <section className="cuisine-section" aria-labelledby="cuisine-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FOLLOW YOUR CRAVINGS</span>
              <h2 id="cuisine-title">What's on your mind?</h2>
            </div>
            <span className="small-note">
              Big cravings. Endless possibilities.
            </span>
          </div>
          <div className="categories">
            {categories.map((item) => (
              <button
                key={item.name}
                className={`category ${category === item.name ? "selected" : ""}`}
                onClick={() => {
                  setCategory(item.name);
                  setSavedOnly(false);
                }}
                aria-pressed={category === item.name}
              >
                <span className="category-image">
                  <img src={item.image} alt="" loading="lazy" />
                  {item.name === "All" && (
                    <span className="all-category">
                      <UtensilsCrossed size={25} />
                    </span>
                  )}
                </span>
                <span>{item.name === "All" ? "All cravings" : item.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section
          className="restaurant-section"
          id="restaurants"
          aria-labelledby="restaurant-title"
        >
          <div className="section-heading restaurant-heading">
            <div>
              <span className="eyebrow">THE GOOD STUFF, CLOSE BY</span>
              <h2 id="restaurant-title">
                {savedOnly ? "Your saved favorites" : "Restaurants near you"}
                <span className="restaurant-count">{visible.length}</span>
              </h2>
            </div>
            <span className="live-location">
              <span /> Fresh picks in {address.split(",")[0]}
            </span>
          </div>
          <div className="filter-row">
            <button
              className={
                Object.values(filters).some(Boolean)
                  ? "filter active"
                  : "filter"
              }
              onClick={() => setModal("filters")}
            >
              <SlidersHorizontal size={15} />
              Filters
              {Object.values(filters).filter(Boolean).length > 0 && (
                <span className="filter-count">
                  {Object.values(filters).filter(Boolean).length}
                </span>
              )}
            </button>
            <label className="filter sort-filter">
              <ArrowDownUp size={14} />
              <select
                aria-label="Sort restaurants"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="recommended">Sort by</option>
                <option value="rating">Top rated</option>
                <option value="time">Fastest delivery</option>
                <option value="price">Price: low to high</option>
              </select>
              <ChevronDown size={13} />
            </label>
            <button
              className={`filter ${filters.fast ? "active" : ""}`}
              aria-pressed={filters.fast}
              onClick={() => toggleFilter("fast")}
            >
              <Clock3 size={14} />
              Fast delivery
            </button>
            <button
              className={`filter ${filters.rating ? "active" : ""}`}
              aria-pressed={filters.rating}
              onClick={() => toggleFilter("rating")}
            >
              Ratings 4.5+
              <Star size={13} />
            </button>
            <button
              className={`filter ${filters.veg ? "active" : ""}`}
              aria-pressed={filters.veg}
              onClick={() => toggleFilter("veg")}
            >
              <Leaf size={14} />
              Pure veg
            </button>
            <button
              className={`filter ${filters.offers ? "active" : ""}`}
              onClick={() => {
                toggleFilter("offers");
                setSort(filters.offers ? "recommended" : "price");
              }}
              aria-pressed={filters.offers}
            >
              <BadgePercent size={14} />
              Great offers
            </button>
            <button
              className={`filter saved-filter ${savedOnly ? "active" : ""}`}
              onClick={() => setSavedOnly(!savedOnly)}
              aria-pressed={savedOnly}
            >
              <Heart size={14} />
              Saved
            </button>
          </div>
          {visible.length ? (
            <div className="restaurant-grid">
              {visible.map((item) => (
                <article className="restaurant-card" key={item.id}>
                  <div className="restaurant-image-wrap">
                    <button
                      className="image-button"
                      onClick={() => openMenu(item)}
                      aria-label={`View ${item.name} menu`}
                    >
                      <img
                        src={item.image}
                        alt={`${item.category} from ${item.name}`}
                        loading="lazy"
                      />
                    </button>
                    {item.tag && (
                      <span className="restaurant-tag">
                        {item.id === 1 ? (
                          <Flame size={12} />
                        ) : (
                          <Sparkles size={11} />
                        )}
                        {item.tag}
                      </span>
                    )}
                    <button
                      className={`favorite-button ${favorites.includes(item.id) ? "is-favorite" : ""}`}
                      onClick={() => toggleFavorite(item.id)}
                      aria-label={`${favorites.includes(item.id) ? "Unsave" : "Save"} ${item.name}`}
                      aria-pressed={favorites.includes(item.id)}
                    >
                      <Heart
                        size={18}
                        fill={
                          favorites.includes(item.id) ? "currentColor" : "none"
                        }
                      />
                    </button>
                    <span className="offer-label">
                      <BadgePercent size={15} />
                      {item.offer}
                    </span>
                    <span className="delivery-time">
                      <Clock3 size={12} />
                      {item.time}-{item.time + 5} min
                    </span>
                  </div>
                  <button
                    className="restaurant-info"
                    onClick={() => openMenu(item)}
                  >
                    <div className="restaurant-title">
                      <h3>{item.name}</h3>
                      <span className="rating">
                        <Star size={11} fill="currentColor" />
                        {item.rating.toFixed(1)}
                      </span>
                    </div>
                    <p>{item.cuisine}</p>
                    <div className="restaurant-meta">
                      <span>
                        {address.split(",")[0]} <span className="dot">·</span>{" "}
                        1.{item.id + 1} km
                      </span>
                      <span>₹{item.price} for two</span>
                    </div>
                  </button>
                  <div className="card-footer">
                    <span className="delivery-dot" />
                    <span>
                      {item.time <= 25
                        ? "Free delivery on your first order"
                        : "Freshly prepared, always"}
                    </span>
                    <ChevronRight size={13} />
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={35} />
              <h3>No bites found</h3>
              <p>Try a different craving or clear your filters.</p>
              <button className="primary-button" onClick={reset}>
                See all restaurants
              </button>
            </div>
          )}
        </section>
        <section className="bottom-banner">
          <span className="bottom-banner-icon">
            <Leaf size={28} />
          </span>
          <div>
            <h3>Good food. Better together.</h3>
            <p>From your favorite kitchen to your favorite people.</p>
          </div>
          <span className="bottom-banner-note">
            A little joy, delivered. <Heart size={16} />
          </span>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <a href="#" className="brand footer-brand">
            crave<span className="brand-dot">.</span>
          </a>
          <span>Made for the love of food.</span>
          <span className="footer-right">
            © {new Date().getFullYear()} Crave <span>•</span> A React demo,
            served fresh.
          </span>
        </div>
      </footer>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button
          className={!savedOnly ? "current" : ""}
          onClick={() => {
            reset();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Home size={21} />
          Home
        </button>
        <button onClick={() => setModal("offers")}>
          <BadgePercent size={21} />
          Offers
        </button>
        <button
          className={savedOnly ? "current" : ""}
          onClick={() => {
            setSavedOnly(true);
            setCategory("All");
            browse();
          }}
        >
          <Heart size={21} />
          Saved
        </button>
        <button onClick={() => setModal("account")}>
          <UserRound size={21} />
          Account
        </button>
      </nav>
      {count > 0 && !modal && (
        <button className="mobile-cart-bar" onClick={() => setModal("cart")}>
          <span>
            <ShoppingBag size={17} />
            {count} item{count > 1 ? "s" : ""} · ₹{subtotal}
          </span>
          <span>
            View cart <ArrowRight size={16} />
          </span>
        </button>
      )}
      {toast && (
        <div className="toast" role="status">
          <Check size={17} />
          {toast}
        </div>
      )}

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-label={
              modal === "menu"
                ? restaurant.name
                : modal === "cart"
                  ? "Your cart"
                  : modal === "account"
                    ? "Your account"
                    : modal === "location"
                      ? "Delivery location"
                      : modal === "success"
                        ? "Order confirmation"
                        : modal === "filters"
                          ? "Restaurant filters"
                          : "Available offers"
            }
            className={`modal ${modal === "cart" ? "cart-drawer" : ""} ${modal === "menu" ? "menu-modal" : ""}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setModal(null)}
              aria-label="Close dialog"
            >
              <X size={21} />
            </button>
            {modal === "menu" && (
              <>
                <img
                  className="menu-cover"
                  src={restaurant.image}
                  alt={restaurant.category}
                />
                <div className="modal-content">
                  <span className="eyebrow">A GOOD CHOICE, REALLY</span>
                  <h2>{restaurant.name}</h2>
                  <p className="muted">{restaurant.cuisine}</p>
                  <div className="menu-stats">
                    <span>
                      <Star size={15} fill="currentColor" />
                      {restaurant.rating}
                    </span>
                    <span>
                      <Clock3 size={15} />
                      {restaurant.time}-{restaurant.time + 5} min
                    </span>
                    <span>₹{restaurant.price} for two</span>
                  </div>
                  <div className="menu-offer">
                    <BadgePercent size={19} />
                    {restaurant.offer}
                    <small>Use CRAVE50 at checkout</small>
                  </div>
                  <h3 className="menu-subheading">The crowd favorites</h3>
                  {menuNames[restaurant.category].map((dishName, index) => {
                    const dish = {
                      id: `${restaurant.id}-${index}`,
                      name: dishName,
                      restaurant: restaurant.name,
                      price: Math.round(
                        restaurant.price *
                          (index === 0 ? 0.85 : index === 1 ? 0.75 : 0.6),
                      ),
                      image: restaurant.image,
                    };
                    const quantity =
                      cart.find((item) => item.id === dish.id)?.quantity || 0;
                    const vegetarian = !/chicken|original cheeseburger/i.test(
                      dishName,
                    );
                    return (
                      <div className="menu-item" key={dish.id}>
                        <div>
                          <span
                            className="veg-mark"
                            aria-label={
                              vegetarian ? "Vegetarian" : "Non-vegetarian"
                            }
                            style={
                              vegetarian
                                ? undefined
                                : { borderColor: "#b64c36" }
                            }
                          >
                            <span
                              style={
                                vegetarian
                                  ? undefined
                                  : { background: "#b64c36" }
                              }
                            />
                          </span>
                          <h4>{dish.name}</h4>
                          <strong>₹{dish.price}</strong>
                          <p>
                            {index === 0
                              ? "Our signature favorite, made fresh with the best ingredients."
                              : "Freshly made, full of flavor. A perfect addition to your order."}
                          </p>
                        </div>
                        <div className="dish-image">
                          <img src={dish.image} alt={dish.name} />
                          {quantity ? (
                            <div className="quantity-control">
                              <button
                                aria-label={`Remove one ${dish.name}`}
                                onClick={() => changeQuantity(dish.id, -1)}
                              >
                                <Minus size={14} />
                              </button>
                              <b>{quantity}</b>
                              <button
                                aria-label={`Add one ${dish.name}`}
                                onClick={() => addItem(dish)}
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          ) : (
                            <button
                              className="add-button"
                              onClick={() => addItem(dish)}
                            >
                              ADD <Plus size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {count > 0 && (
                    <button
                      className="primary-button full-width"
                      onClick={() => setModal("cart")}
                    >
                      View cart ({count}) <ArrowRight size={17} />
                    </button>
                  )}
                </div>
              </>
            )}
            {modal === "cart" && (
              <div className="modal-content cart-content">
                <span className="eyebrow">YOUR NEXT HAPPY MOMENT</span>
                <h2>
                  Your cart <span className="restaurant-count">{count}</span>
                </h2>
                {cart.length ? (
                  <>
                    <div className="cart-address">
                      <MapPin size={19} />
                      <div>
                        <strong>Delivering to</strong>
                        <p>{address}</p>
                      </div>
                      <button
                        onClick={() => {
                          setAddressDraft(address);
                          setModal("location");
                        }}
                      >
                        Change
                      </button>
                    </div>
                    <div className="cart-items">
                      {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                          <img src={item.image} alt="" />
                          <div>
                            <small>{item.restaurant}</small>
                            <h4>{item.name}</h4>
                            <strong>₹{item.price}</strong>
                          </div>
                          <div className="quantity-control">
                            <button
                              onClick={() => changeQuantity(item.id, -1)}
                              aria-label={`Remove one ${item.name}`}
                            >
                              <Minus size={13} />
                            </button>
                            <b>{item.quantity}</b>
                            <button
                              onClick={() => changeQuantity(item.id, 1)}
                              aria-label={`Add one ${item.name}`}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      className={`coupon-button ${coupon ? "applied" : ""}`}
                      onClick={() => setCoupon(!coupon)}
                    >
                      <TicketPercent size={20} />
                      <span>
                        {coupon
                          ? "CRAVE50 applied. Delicious savings!"
                          : "Apply CRAVE50 for 50% off, up to ₹100"}
                      </span>
                      {coupon ? <Check size={18} /> : <Plus size={18} />}
                    </button>
                    <div className="bill">
                      <h3>Bill details</h3>
                      <p>
                        Item total <span>₹{subtotal}</span>
                      </p>
                      {coupon && (
                        <p className="savings">
                          Your savings <span>-₹{discount}</span>
                        </p>
                      )}
                      <p>
                        Delivery fee{" "}
                        <span>{delivery ? `₹${delivery}` : "FREE"}</span>
                      </p>
                      <p className="bill-total">
                        To pay <span>₹{total}</span>
                      </p>
                    </div>
                    <p className="demo-note">
                      Demo checkout. No payment or real order will be made.
                    </p>
                    <button
                      className="primary-button full-width"
                      onClick={() => {
                        setOrder({ total, count });
                        setCart([]);
                        setCoupon(false);
                        setModal("success");
                      }}
                    >
                      Place demo order · ₹{total}
                      <ArrowRight size={17} />
                    </button>
                  </>
                ) : (
                  <div className="empty-state">
                    <ShoppingBag size={45} />
                    <h3>A little empty. A lot of potential.</h3>
                    <p>Your next favorite meal is waiting.</p>
                    <button
                      className="primary-button"
                      onClick={() => {
                        setModal(null);
                        browse();
                      }}
                    >
                      Find something delicious
                    </button>
                  </div>
                )}
              </div>
            )}
            {modal === "location" && (
              <form
                className="modal-content"
                onSubmit={(event) => {
                  event.preventDefault();
                  const next = addressDraft.trim();
                  if (!next) return;
                  setAddress(next);
                  localStorage.setItem("crave-address", JSON.stringify(next));
                  setModal(null);
                  setToast("Delivery location updated");
                }}
              >
                <span className="modal-symbol">
                  <MapPin size={27} />
                </span>
                <h2>Where's the craving?</h2>
                <p className="muted">Choose your delivery neighborhood.</p>
                <label className="form-label">
                  Delivery address
                  <input
                    autoFocus
                    required
                    value={addressDraft}
                    onChange={(event) => setAddressDraft(event.target.value)}
                    placeholder="Area, city"
                    maxLength={100}
                  />
                </label>
                <div className="suggested-locations">
                  {[
                    "Indiranagar, Bengaluru",
                    "Koramangala, Bengaluru",
                    "HSR Layout, Bengaluru",
                  ].map((place) => (
                    <button
                      type="button"
                      key={place}
                      onClick={() => setAddressDraft(place)}
                    >
                      <MapPin size={15} />
                      {place}
                      <ChevronRight size={14} />
                    </button>
                  ))}
                </div>
                <button className="primary-button full-width" type="submit">
                  Deliver here <ArrowRight size={17} />
                </button>
                <p className="demo-note">
                  Demo locations. Delivery availability is illustrative.
                </p>
              </form>
            )}
            {modal === "offers" && (
              <div className="modal-content">
                <span className="modal-symbol">
                  <BadgePercent size={28} />
                </span>
                <h2>A little extra on us.</h2>
                <p className="muted">
                  A good meal tastes better with a great deal.
                </p>
                <div className="offer-ticket">
                  <span className="eyebrow">YOUR FIRST BITE</span>
                  <h3>50% off your order</h3>
                  <p>Save up to ₹100 on any restaurant.</p>
                  <div>
                    <strong>CRAVE50</strong>
                    <button
                      onClick={() => {
                        setCoupon(true);
                        setToast("CRAVE50 applied to your next order");
                        setModal(null);
                      }}
                    >
                      Apply offer <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
                <div className="offer-ticket secondary-ticket">
                  <Truck size={25} />
                  <h3>Good food. Free delivery.</h3>
                  <p>
                    Delivery is on us on orders of ₹499 or more. Applied
                    automatically.
                  </p>
                </div>
                <p className="demo-note">
                  Offers apply to this demo experience only.
                </p>
              </div>
            )}
            {modal === "account" && (
              <form
                className="modal-content"
                onSubmit={(event) => {
                  event.preventDefault();
                  const next = new FormData(event.currentTarget)
                    .get("name")
                    .trim();
                  if (!next) return;
                  setName(next);
                  localStorage.setItem("crave-name", JSON.stringify(next));
                  setToast(`Welcome${name ? " back" : ""}, ${next}!`);
                  setModal(null);
                }}
              >
                <span className="modal-symbol">
                  <UserRound size={27} />
                </span>
                <h2>{name ? `Hey, ${name}.` : "A seat at the table."}</h2>
                <p className="muted">
                  {name
                    ? "Your cravings, your favorites, your little corner."
                    : "What should we call you?"}
                </p>
                <label className="form-label">
                  Your name
                  <input
                    name="name"
                    required
                    maxLength={24}
                    defaultValue={name}
                    placeholder="Enter your name"
                    autoComplete="given-name"
                  />
                </label>
                <button className="primary-button full-width" type="submit">
                  {name ? "Update profile" : "Continue"}
                  <ArrowRight size={17} />
                </button>
                <p className="demo-note">
                  Local demo profile. No password or personal data required.
                </p>
                {name && (
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setName("");
                      localStorage.removeItem("crave-name");
                      setModal(null);
                    }}
                  >
                    Sign out
                  </button>
                )}
              </form>
            )}
            {modal === "filters" && (
              <div className="modal-content">
                <span className="modal-symbol">
                  <SlidersHorizontal size={27} />
                </span>
                <h2>Find your kind of good.</h2>
                <p className="muted">A few little preferences.</p>
                {[
                  ["fast", "Fast delivery", "At your door in 25-30 minutes"],
                  [
                    "rating",
                    "Top rated",
                    "Loved by locals, rated 4.5 and above",
                  ],
                  ["veg", "Pure vegetarian", "Plant-forward kitchens"],
                  [
                    "offers",
                    "Great offers",
                    "Show the most affordable picks first",
                  ],
                ].map(([key, title, description]) => (
                  <label className="filter-option" key={key}>
                    <span>
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </span>
                    <input
                      type="checkbox"
                      checked={filters[key]}
                      onChange={() => {
                        toggleFilter(key);
                        if (key === "offers")
                          setSort(filters.offers ? "recommended" : "price");
                      }}
                    />
                  </label>
                ))}
                <button
                  className="primary-button full-width"
                  onClick={() => setModal(null)}
                >
                  Show {visible.length} restaurants <ArrowRight size={17} />
                </button>
              </div>
            )}
            {modal === "success" && (
              <div className="modal-content success-content">
                <span className="success-check">
                  <Check size={37} />
                </span>
                <span className="eyebrow">THAT'S A GREAT ORDER</span>
                <h2>Good mood, on its way.</h2>
                <p>
                  Your demo order for {order?.count} item
                  {order?.count !== 1 ? "s" : ""} is confirmed.
                </p>
                <div className="order-summary">
                  <Clock3 size={23} />
                  <div>
                    <strong>About 25-35 minutes</strong>
                    <span>Demo delivery to {address}</span>
                  </div>
                </div>
                <p className="demo-note">
                  This is a demo confirmation. No payment was collected and no
                  real delivery has been scheduled.
                </p>
                <button
                  className="primary-button full-width"
                  onClick={() => setModal(null)}
                >
                  Keep exploring <ArrowRight size={17} />
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
