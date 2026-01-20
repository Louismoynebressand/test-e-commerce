import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronRight, X, CheckCircle2, Truck } from 'lucide-react';
import { PRODUCTS } from './products';
import './App.css';

// --- Context / States Mock --- (Dans un vrai projet on utiliserait Redux ou Context API)
function useCart() {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };
  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  return { cart, addToCart, removeFromCart, total, count: cart.length };
}

// --- Components ---

function Navbar({ cartCount, onOpenCart }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Luxe.</Link>
      <ul className="nav-links">
        <li><Link to="/">Shop</Link></li>
        <li><a href="#collections">Collections</a></li>
      </ul>
      <div className="cart-icon" onClick={onOpenCart}>
        <ShoppingBag size={24} />
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </nav>
  );
}

function CartDrawer({ isOpen, onClose, cart, removeFromCart, total }) {
  const navigate = useNavigate();
  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Bag ({cart.length})</h2>
          <X onClick={onClose} style={{ cursor: 'pointer' }} />
        </div>
        <div className="cart-items">
          {cart.length === 0 ? <p>Your bag is empty.</p> : cart.map((item, i) => (
            <div key={i} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div>
                <h4>{item.name}</h4>
                <p>${item.price}</p>
                <button onClick={() => removeFromCart(i)} style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '0.8rem' }}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-footer">
          <div className="summary-row">
            <span>Total</span>
            <span>${total}</span>
          </div>
          <button className="checkout-btn" disabled={cart.length === 0} onClick={() => { navigate('/checkout'); onClose(); }}>
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductList({ addToCart }) {
  return (
    <>
      <header className="hero fade-in">
        <h1>Essentials.</h1>
        <p>Curated selection of minimalist design and high-performance craftsmanship.</p>
      </header>
      <main className="products-section" id="shop">
        <h2 className="section-title">New Arrivals</h2>
        <div className="products-grid">
          {PRODUCTS.map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="product-image" />
              </Link>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price}</p>
              </div>
              <button className="add-btn" onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === parseInt(id));

  if (!product) return <div>Product not found</div>;

  return (
    <div className="product-detail-container fade-in">
      <img src={product.image} alt={product.name} className="detail-image" />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="detail-price">${product.price}</p>
        <p className="detail-desc">{product.description}</p>
        <ul className="detail-specs">
          {product.specs.map((spec, i) => (
            <li key={i}><CheckCircle2 size={18} color="#d4af37" /> {spec}</li>
          ))}
        </ul>
        <button className="detail-add-btn" onClick={() => addToCart(product)}>Add to Bag</button>
      </div>
    </div>
  );
}

const RELAY_POINTS = [
  { id: 'R1', name: 'Relais Tabac Presse', address: '12 Rue de Rivoli, Paris', distance: '0.5km' },
  { id: 'R2', name: 'Alimentation Générale', address: '45 Blvd Haussmann, Paris', distance: '1.2km' },
  { id: 'R3', name: 'Pressing Émeraude', address: '8 Rue Auber, Paris', distance: '1.8km' }
];

function Checkout({ cart, total }) {
  const [selectedRelay, setSelectedRelay] = useState(null);
  const [isPaid, setIsPaid] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsPaid(true);
  };

  if (isPaid) {
    return (
      <div className="checkout-container text-center" style={{ textAlign: 'center', padding: '100px 0' }}>
        <CheckCircle2 size={64} color="#22c55e" style={{ margin: '0 auto 2rem' }} />
        <h1>Payment Successful!</h1>
        <p>Your order is on its way to <b>{selectedRelay?.name}</b>.</p>
        <Link to="/" className="checkout-btn" style={{ display: 'inline-block', width: 'auto', marginTop: '2rem', padding: '1rem 3rem' }}>Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="checkout-container fade-in">
      <h1 style={{ marginBottom: '3rem' }}>Checkout</h1>
      <div className="checkout-grid">
        <div className="checkout-form">
          <section className="mondial-relay-section">
            <h3><Truck size={20} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} /> Choose your Mondial Relay Point</h3>
            {RELAY_POINTS.map(point => (
              <div
                key={point.id}
                className={`relay-point-card ${selectedRelay?.id === point.id ? 'selected' : ''}`}
                onClick={() => setSelectedRelay(point)}
              >
                <div>
                  <strong>{point.name}</strong>
                  <p style={{ fontSize: '0.8rem', color: '#666' }}>{point.address}</p>
                </div>
                <span>{point.distance}</span>
              </div>
            ))}
          </section>

          <form className="payment-form" onSubmit={handlePayment}>
            <h3>Payment Details</h3>
            <div className="input-group">
              <label>Cardholder Name</label>
              <input type="text" required placeholder="John Doe" />
            </div>
            <div className="input-group">
              <label>Card Number</label>
              <input type="text" required placeholder="**** **** **** ****" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="input-group">
                <label>Expiry</label>
                <input type="text" required placeholder="MM/YY" />
              </div>
              <div className="input-group">
                <label>CVV</label>
                <input type="password" required placeholder="***" />
              </div>
            </div>
            <button className="checkout-btn" type="submit" disabled={!selectedRelay}>
              Pay ${total}
            </button>
            {!selectedRelay && <p style={{ color: 'red', fontSize: '0.8rem', textAlign: 'center' }}>Please select a delivery point first.</p>}
          </form>
        </div>

        <div className="summary-card">
          <h3>Order Summary</h3>
          <div style={{ margin: '2rem 0' }}>
            {cart.map((item, i) => (
              <div key={i} className="summary-row" style={{ fontSize: '0.9rem' }}>
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))}
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>FREE</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Main App ---

function App() {
  const { cart, addToCart, removeFromCart, total, count } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <Router>
      <div className="app-container">
        <Navbar cartCount={count} onOpenCart={() => setIsCartOpen(true)} />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          removeFromCart={removeFromCart}
          total={total}
        />

        <Routes>
          <Route path="/" element={<ProductList addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
          <Route path="/checkout" element={<Checkout cart={cart} total={total} />} />
        </Routes>

        <footer>
          <p>© 2026 LUXE. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
