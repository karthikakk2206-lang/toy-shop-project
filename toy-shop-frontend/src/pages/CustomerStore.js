import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import CustomerAuth from '../components/CustomerAuth';
import { toyApi } from '../services/api';

const FALLBACK_SVG = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='400' height='220' viewBox='0 0 400 220'><rect width='400' height='220' fill='%23fdf6f5'/><path d='M60 140 L90 90 L260 90 L320 130 L350 140 L350 165 L50 165 Z' fill='%23d19c97'/></svg>";

export default function CustomerStore({
  products,
  quantities,
  updateQty,
  searchTerm,
  activeTab,
  setActiveTab,
  currentCustomer,
  onAuthSuccess,
  onLogout,
  cart,
  setCart,
  savedBills,
  fetchBills,
  fetchProducts,
}) {
  const [selectedToy, setSelectedToy] = useState(null);

  const handleSelectToy = (toy) => {
    setSelectedToy(toy);
    setActiveTab('details');
  };

  const handleOrder = (toy) => {
    const stock = toy.stock !== undefined ? Number(toy.stock) : 20;
    if (stock <= 0) return alert('Out of Stock!');
    const qty = quantities[toy.id] || 1;
    setCart([{ id: toy.id, name: toy.name, price: Number(toy.price), qty, total: Number(toy.price) * qty }]);

    if (!currentCustomer) {
      alert('Please Login or Register first!');
      setActiveTab('login');
      return;
    }
    setActiveTab('bill');
  };

  const handleSaveBill = (e) => {
    e.preventDefault();
    const totalAmount = cart.reduce((s, i) => s + i.total, 0);
    toyApi
      .createBill({
        customer_name: currentCustomer.name,
        customer_email: currentCustomer.email,
        items: cart,
        total_amount: totalAmount,
      })
      .then(() => {
        alert('Order Placed Successfully!');
        setCart([]);
        fetchBills(currentCustomer);
        fetchProducts();
        setActiveTab('myorders');
      })
      .catch(() => alert('Error placing order. Check php artisan serve!'));
  };

  return (
    <div className="eshopper-container">
      <aside className="left-categories">
        <div className="cat-header"><span>Categories</span><span>⌄</span></div>
        <div className={`cat-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>All Car Toys</div>
        <div className={`cat-item ${activeTab === 'shop' ? 'active' : ''}`} onClick={() => setActiveTab('shop')}>Racing Cars</div>
        {currentCustomer ? (
          <div>
            <div className={`cat-item ${activeTab === 'myorders' ? 'active' : ''}`} onClick={() => { fetchBills(currentCustomer); setActiveTab('myorders'); }}>
              My Orders ({currentCustomer.name})
            </div>
            <div className="cat-item" style={{ color: '#dc2626' }} onClick={onLogout}>
              Logout ({currentCustomer.name})
            </div>
          </div>
        ) : (
          <div className={`cat-item ${activeTab === 'login' ? 'active' : ''}`} onClick={() => setActiveTab('login')}>
            Customer Login / Register
          </div>
        )}
        <div className={`cat-item ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => setActiveTab('contact')}>Contact Us</div>
      </aside>

      <main className="right-main">
        {activeTab === 'login' && <CustomerAuth onAuthSuccess={onAuthSuccess} />}

        {activeTab === 'home' && (
          <div>
            <div className="hero-banner">
              <img src={products[0]?.image || '/images/car1.jpg'} onError={(e) => { e.target.src = FALLBACK_SVG; }} alt="Banner" />
              <div className="hero-overlay">
                <p>10% OFF YOUR FIRST ORDER</p>
                <h1>Miniature Racing Cars</h1>
                <button className="hero-btn" onClick={() => setActiveTab('shop')}>Shop Now</button>
              </div>
            </div>
            <div className="section-title">— Featured Car Toys —</div>
            <div className="product-grid">
              {products.map((toy) => (
                <ProductCard
                  key={toy.id}
                  toy={toy}
                  qty={quantities[toy.id] || 1}
                  updateQty={updateQty}
                  onSelectToy={handleSelectToy}
                  onOrder={handleOrder}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'shop' && (
          <div>
            <div className="section-title">— All Car Toys —</div>
            <div className="product-grid">
              {products
                .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((toy) => (
                  <ProductCard
                    key={toy.id}
                    toy={toy}
                    qty={quantities[toy.id] || 1}
                    updateQty={updateQty}
                    onSelectToy={handleSelectToy}
                    onOrder={handleOrder}
                  />
                ))}
            </div>
          </div>
        )}

        {activeTab === 'details' && selectedToy && (
          <div className="panel-box">
            <button onClick={() => setActiveTab('home')} style={{ marginBottom: '15px', padding: '6px 14px', border: '1px solid #d19c97', background: '#fff', cursor: 'pointer' }}>Back</button>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', alignItems: 'center' }}>
              <img src={selectedToy.image} onError={(e) => { e.target.src = FALLBACK_SVG; }} alt={selectedToy.name} style={{ width: '300px', height: '220px', objectFit: 'cover' }} />
              <div>
                <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{selectedToy.name}</div>
                <p style={{ margin: '10px 0' }}>{selectedToy.description}</p>
                <div>Unit Price: <strong>Rs.{selectedToy.price}</strong></div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', margin: '15px 0', color: '#d19c97' }}>
                  Total: Rs.{Number(selectedToy.price) * (quantities[selectedToy.id] || 1)}
                </div>
                <button className="hero-btn" style={{ background: '#d19c97', color: '#fff' }} onClick={() => handleOrder(selectedToy)}>Order Now</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bill' && (
          <div className="panel-box">
            <div className="section-title">— Confirm Order —</div>
            {cart.length === 0 ? (
              <p>Cart is empty.</p>
            ) : (
              <form onSubmit={handleSaveBill}>
                <div style={{ marginBottom: '10px' }}>Customer: <strong>{currentCustomer?.name}</strong> ({currentCustomer?.email})</div>
                {cart.map((item, idx) => <div key={idx}>{item.name} x {item.qty} = Rs.{item.total}</div>)}
                <div style={{ fontSize: '20px', fontWeight: 'bold', margin: '15px 0' }}>Total: Rs.{cart.reduce((s, i) => s + i.total, 0)}</div>
                <button type="submit" className="hero-btn" style={{ background: '#d19c97', color: '#fff' }}>Place Order</button>
              </form>
            )}
          </div>
        )}

        {activeTab === 'myorders' && (
          <div className="panel-box">
            <div className="section-title">— My Orders ({currentCustomer?.name}) —</div>
            {savedBills.length === 0 ? (
              <p>No orders yet.</p>
            ) : (
              savedBills.map((b) => {
                const list = typeof b.items === 'string' ? JSON.parse(b.items) : b.items;
                const text = list.map((x) => `${x.name} (x${x.qty}) - Rs.${x.total}`).join(', ');
                return (
                  <div key={b.id} style={{ padding: '12px', border: '1px solid #edf1ff', marginBottom: '10px', background: '#fdf6f5' }}>
                    <div>Order ID: #{b.id} | {text}</div>
                    <div>Paid: Rs.{b['total_amount']} | Date: {b['created_at']}</div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="panel-box">
            <div className="section-title">— Contact Us —</div>
            <div>Address: 123 Main Road, Anna Nagar, Chennai | Phone: +91 98765 43210</div>
          </div>
        )}
      </main>
    </div>
  );
}
