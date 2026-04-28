import React, { useState, useEffect } from 'react';
import { Server, Search, ShoppingCart, X, Plus, Trash2, CheckCircle, Leaf } from 'lucide-react';
import './App.css';

function Ec2Header() {
  const [ec2Info, setEc2Info] = useState({ instanceId: 'Loading...', cpuUtilization: 'Loading...' });

  useEffect(() => {
    fetch('/ec2-info.json')
      .then(res => res.json())
      .then(data => {
        setEc2Info({
          instanceId: data.instanceId || 'Unknown Instance',
          cpuUtilization: data.cpuUtilization || 'N/A'
        });
      })
      .catch(err => {
        console.warn('Could not fetch EC2 info. Expected if running locally without backend.', err);
        setEc2Info({
          instanceId: 'Pending / Local',
          cpuUtilization: 'N/A'
        });
      });
  }, []);

  return (
    <div className="ec2-header">
      <div className="ec2-item">
        <Server size={16} className="ec2-icon" />
        <span><strong>Instance ID:</strong> {ec2Info.instanceId}</span>
      </div>
      <div className="ec2-item">
        <span><strong>CPU:</strong> {ec2Info.cpuUtilization}</span>
      </div>
    </div>
  );
}

const PRODUCTS = [
  { id: 1, name: 'Fresh Organic Apples', category: 'Fruits', price: 4.99, icon: '🍎', isFestival: true },
  { id: 2, name: 'Premium Basmati Rice', category: 'Grains', price: 12.50, icon: '🌾', isFestival: true },
  { id: 3, name: 'Assorted Sweets Box', category: 'Desserts', price: 18.99, icon: '🍬', isFestival: true },
  { id: 4, name: 'Farm Fresh Milk', category: 'Dairy', price: 3.49, icon: '🥛', isFestival: false },
  { id: 5, name: 'Saffron Threads', category: 'Spices', price: 24.00, icon: '🌺', isFestival: true },
  { id: 6, name: 'Almonds & Cashews', category: 'Snacks', price: 15.99, icon: '🥜', isFestival: true },
  { id: 7, name: 'Green Vegetables Pack', category: 'Vegetables', price: 8.50, icon: '🥦', isFestival: false },
  { id: 8, name: 'Ghee (Clarified Butter)', category: 'Dairy', price: 14.00, icon: '🧈', isFestival: true },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API call
    setTimeout(() => {
      setCart([]);
      setIsCheckingOut(false);
      setIsCartOpen(false);
      alert("Order placed successfully! Thank you for shopping.");
    }, 1500);
  };

  return (
    <div className="app-container">
      <Ec2Header />
      
      {/* Navbar */}
      <nav className="navbar">
        <div className="brand">
          <h1><Leaf size={28} /> FreshBasket</h1>
          <div className="festival-badge">🎉 Festival Mega Sale - Up to 50% Off!</div>
        </div>

        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search groceries, sweets, essentials..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          <ShoppingCart size={24} />
          {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
          <span>Cart</span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="main-container">
        <h2 className="section-title">
          {searchTerm ? `Search Results for "${searchTerm}"` : "Festival Specials & Daily Needs"}
        </h2>
        
        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                {product.isFestival && <span className="product-badge">Festival Special</span>}
                <div className="product-icon-wrapper">
                  {product.icon}
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3>{product.name}</h3>
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                    <Plus size={18} /> Add to Cart
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No products found matching your search.</p>
          )}
        </div>
      </main>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={(e) => { if (e.target.className === 'cart-overlay') setIsCartOpen(false) }}>
          <div className="cart-sidebar">
            <div className="cart-header">
              <h2><ShoppingCart size={24} /> Your Cart</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <div className="cart-item-icon">{item.icon}</div>
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <div className="cart-item-price">${item.price.toFixed(2)}</div>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(index)}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <button 
                className="checkout-btn" 
                disabled={cart.length === 0 || isCheckingOut}
                onClick={handleCheckout}
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
