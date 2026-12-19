import { useMemo, useState } from "react";

const products = [
  {
    id: 1,
    name: "Pebble Ceramic Vase",
    category: "Home",
    price: 42,
    color: "Sand",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85",
    label: "Bestseller",
  },
  {
    id: 2,
    name: "Everyday Tote",
    category: "Accessories",
    price: 36,
    color: "Natural canvas",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    label: "",
  },
  {
    id: 3,
    name: "Soft Form Throw",
    category: "Textiles",
    price: 88,
    color: "Oatmeal",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    label: "New",
  },
  {
    id: 4,
    name: "Studio Table Lamp",
    category: "Home",
    price: 124,
    color: "Warm white",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    label: "",
  },
  {
    id: 5,
    name: "Ritual Coffee Cup",
    category: "Home",
    price: 28,
    color: "Moss",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85",
    label: "",
  },
  {
    id: 6,
    name: "Weekend Market Bag",
    category: "Accessories",
    price: 54,
    color: "Olive",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85",
    label: "",
  },
  {
    id: 7,
    name: "Linen Table Runner",
    category: "Textiles",
    price: 64,
    color: "Natural",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    label: "",
  },
  {
    id: 8,
    name: "Daily Carry Bottle",
    category: "Accessories",
    price: 32,
    color: "Terracotta",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85",
    label: "Popular",
  },
];

const categories = ["All objects", "Home", "Accessories", "Textiles"];

function App() {
  const [activeCategory, setActiveCategory] = useState("All objects");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All objects" || product.category === activeCategory;
      const matchesSearch =
        !query ||
        `${product.name} ${product.category} ${product.color}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartItems = products.filter((product) => cart[product.id]);
  const cartCount = Object.values(cart).reduce((total, count) => total + count, 0);
  const cartTotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0,
  );

  function addToCart(productId) {
    setCart((currentCart) => ({
      ...currentCart,
      [productId]: (currentCart[productId] || 0) + 1,
    }));
  }

  function updateQuantity(productId, change) {
    setCart((currentCart) => {
      const nextQuantity = (currentCart[productId] || 0) + change;
      const nextCart = { ...currentCart };
      if (nextQuantity <= 0) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = nextQuantity;
      }
      return nextCart;
    });
  }

  return (
    <div className="storefront">
      <div className="announcement">
        A little something extra: complimentary shipping on orders over $75
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Form and Field home">
          form<span>&amp;</span>field
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop">Shop all</a>
          <a href="#story">Our approach</a>
          <a href="#newsletter">Journal</a>
        </nav>
        <button
          className="cart-button"
          type="button"
          onClick={() => setCartOpen((isOpen) => !isOpen)}
          aria-expanded={cartOpen}
          aria-label={`Shopping bag, ${cartCount} items`}
        >
          Bag <span className="cart-count">{cartCount}</span>
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Good things, made to last</p>
            <h1>Thoughtful things for everyday.</h1>
            <p className="hero-description">
              Everyday essentials, considered carefully. Designed to be used,
              loved, and kept around.
            </p>
            <a className="primary-link" href="#shop">
              Find your favorites <span aria-hidden="true">↗</span>
            </a>
            <div className="hero-note">
              <span className="note-line" />
              Made for slower mornings and everything after.
            </div>
          </div>
          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=90"
              alt="Warm, sunlit living room with simple natural furnishings"
            />
            <div className="image-caption">
              <span>Room to breathe</span>
              <span>01 / 03</span>
            </div>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A considered collection</p>
              <h2>Objects for living</h2>
            </div>
            <p className="section-description">
              Useful, beautiful, and a little bit special.
              <br />
              The pieces you reach for every day.
            </p>
          </div>

          <div className="shop-toolbar">
            <div className="category-list" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  className={`category-button${activeCategory === category ? " active" : ""}`}
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
            <label className="search-box">
              <span className="visually-hidden">Search products</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="search-icon"
              >
                <circle cx="8.8" cy="8.8" r="5.8" />
                <path d="m13.2 13.2 4 4" />
              </svg>
              <input
                type="search"
                placeholder="Search objects"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img
                    className="product-image"
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                  {product.label && (
                    <span className="product-label">{product.label}</span>
                  )}
                  <button
                    className="quick-add"
                    type="button"
                    onClick={() => addToCart(product.id)}
                    aria-label={`Add ${product.name} to bag`}
                  >
                    +
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.color}</p>
                  </div>
                  <span className="product-price">${product.price}</span>
                </div>
              </article>
            ))}
          </div>
          {visibleProducts.length === 0 && (
            <p className="empty-results">
              No objects found. Try another search or category.
            </p>
          )}
          <div className="collection-note">
            <span>8</span> good things. No unnecessary things.
          </div>
        </section>

        <section className="story-section" id="story">
          <div className="story-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="A calm, naturally textured home"
              loading="lazy"
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Less, but better</p>
            <h2>Good design feels like it belongs.</h2>
            <p>
              We believe the best things don’t ask for attention. They just
              make everyday life feel a little more considered. So we choose
              honest materials, useful forms, and makers who care about the
              details.
            </p>
            <a className="text-link" href="#newsletter">
              A little more about us <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="newsletter" id="newsletter">
          <p className="eyebrow">Notes from the slow lane</p>
          <h2>A good thing in your inbox.</h2>
          <p>New finds, thoughtful ideas, and the occasional little treat.</p>
          <form
            className="newsletter-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="visually-hidden" htmlFor="email">
              Your email address
            </label>
            <input id="email" type="email" placeholder="Your email address" />
            <button type="submit" aria-label="Subscribe">
              Join us <span aria-hidden="true">→</span>
            </button>
          </form>
          <span className="newsletter-footnote">Just the good stuff. Promise.</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top">
          form<span>&amp;</span>field
        </a>
        <span>Thoughtful things, for everyday.</span>
        <span>© 2026 Form &amp; Field</span>
      </footer>

      {cartOpen && (
        <aside className="cart-panel" aria-label="Shopping bag">
          <div className="cart-panel-header">
            <div>
              <p className="eyebrow">Your good things</p>
              <h2>Your bag ({cartCount})</h2>
            </div>
            <button
              className="close-cart"
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="Close shopping bag"
            >
              ×
            </button>
          </div>
          {cartItems.length === 0 ? (
            <p className="cart-empty">Your bag is waiting for something lovely.</p>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((product) => (
                  <div className="cart-item" key={product.id}>
                    <img src={product.image} alt="" />
                    <div className="cart-item-info">
                      <h3>{product.name}</h3>
                      <p>${product.price} · {product.color}</p>
                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`Remove one ${product.name}`}
                        >
                          −
                        </button>
                        <span>{cart[product.id]}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Add one ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <span className="cart-item-total">
                      ${product.price * cart[product.id]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="cart-total">
                <span>Subtotal</span>
                <strong>${cartTotal}</strong>
              </div>
              <button className="checkout-button" type="button">
                Checkout <span aria-hidden="true">→</span>
              </button>
              <p className="cart-disclaimer">
                This demo storefront does not process orders.
              </p>
            </>
          )}
        </aside>
      )}
    </div>
  );
}

export default App;
