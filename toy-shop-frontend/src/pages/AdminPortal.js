import React, { useState } from 'react';
import { toyApi } from '../services/api';

const FALLBACK_SVG = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='400' height='220' viewBox='0 0 400 220'><rect width='400' height='220' fill='%23fdf6f5'/><path d='M60 140 L90 90 L260 90 L320 130 L350 140 L350 165 L50 165 Z' fill='%23d19c97'/></svg>";

export default function AdminPortal({ products, customersList, savedBills, fetchProducts, fetchCustomers, fetchBills }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(localStorage.getItem('isAdminAuth') === 'true');
  const [savedAdminUser, setSavedAdminUser] = useState(localStorage.getItem('adminUsername') || 'admin');
  const [savedAdminPass, setSavedAdminPass] = useState(localStorage.getItem('adminPassword') || 'admin123');
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [newAdminUser, setNewAdminUser] = useState('');
  const [newAdminPass, setNewAdminPass] = useState('');

  const [activeTab, setActiveTab] = useState('productmanagement');
  const [editPrices, setEditPrices] = useState({});
  const [editNames, setEditNames] = useState({});
  const [editStocks, setEditStocks] = useState({});
  const [editImages, setEditImages] = useState({});

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminUser.trim() === savedAdminUser.trim() && adminPass.trim() === savedAdminPass.trim()) {
      localStorage.setItem('isAdminAuth', 'true');
      setIsAdminLoggedIn(true);
      fetchProducts();
      fetchCustomers();
      fetchBills();
    } else {
      alert('Invalid Username or Password! (Use: admin / admin123)');
    }
  };

  const handleChangeCredentials = (e) => {
    e.preventDefault();
    localStorage.setItem('adminUsername', newAdminUser.trim());
    localStorage.setItem('adminPassword', newAdminPass.trim());
    setSavedAdminUser(newAdminUser.trim());
    setSavedAdminPass(newAdminPass.trim());
    setNewAdminUser('');
    setNewAdminPass('');
    alert('Credentials Updated!');
  };

  const handleUpdateProduct = (toy) => {
    const formData = new FormData();
    formData.append('name', editNames[toy.id] !== undefined ? editNames[toy.id] : toy.name);
    formData.append('price', editPrices[toy.id] !== undefined ? editPrices[toy.id] : toy.price);
    formData.append('stock', editStocks[toy.id] !== undefined ? editStocks[toy.id] : (toy.stock || 20));
    if (editImages[toy.id]) formData.append('image', editImages[toy.id]);

    toyApi
      .updateProduct(toy.id, formData)
      .then(() => {
        alert('Product Updated!');
        setEditImages((prev) => ({ ...prev, [toy.id]: null }));
        fetchProducts();
      })
      .catch(() => alert('Error updating. Check php artisan serve!'));
  };

  if (!isAdminLoggedIn) {
    return (
      <div style={{ maxWidth: '420px', margin: '60px auto', padding: '0 20px' }}>
        <div className="panel-box" style={{ textAlign: 'center' }}>
          <div className="section-title">— Admin Login —</div>
          <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
            <label><strong>Username:</strong></label><br />
            <input type="text" placeholder="admin" value={adminUser} onChange={(e) => setAdminUser(e.target.value)} required style={{ maxWidth: '100%' }} />
            <label><strong>Password:</strong></label><br />
            <input type="password" placeholder="admin123" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} required style={{ width: '100%', padding: '10px', margin: '6px 0 18px 0', border: '1px solid #d1d5db' }} />
            <button type="submit" className="hero-btn" style={{ background: '#d19c97', color: '#fff', width: '100%' }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="eshopper-container" style={{ marginTop: '20px' }}>
      <aside className="left-categories">
        <div className="cat-header"><span>Admin Panel</span><span>⌄</span></div>
        <div className={`cat-item ${activeTab === 'productmanagement' ? 'active' : ''}`} onClick={() => { fetchProducts(); setActiveTab('productmanagement'); }}>Product Management</div>
        <div className={`cat-item ${activeTab === 'customermanagement' ? 'active' : ''}`} onClick={() => { fetchCustomers(); setActiveTab('customermanagement'); }}>Customer Management</div>
        <div className={`cat-item ${activeTab === 'ordermanagement' ? 'active' : ''}`} onClick={() => { fetchBills(); setActiveTab('ordermanagement'); }}>Order Management</div>
        <div className={`cat-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>Change Login Password</div>
        <div className="cat-item" style={{ borderTop: '2px solid #edf1ff', color: '#dc2626', fontWeight: '600' }} onClick={() => { localStorage.removeItem('isAdminAuth'); setIsAdminLoggedIn(false); }}>Logout</div>
        <div className="cat-item" style={{ color: '#888' }} onClick={() => { window.location.href = '/'; }}>Back to Store</div>
      </aside>

      <main className="right-main">
        {activeTab === 'productmanagement' && (
          <div className="panel-box">
            <div className="section-title">— Product Management —</div>
            {products.map((toy) => (
              <div key={toy.id} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', borderBottom: '1px solid #edf1ff', paddingBottom: '12px' }}>
                <img src={toy.image} onError={(e) => { e.target.src = FALLBACK_SVG; }} alt={toy.name} style={{ width: '70px', height: '55px', objectFit: 'cover' }} />
                <input type="text" value={editNames[toy.id] !== undefined ? editNames[toy.id] : toy.name} onChange={(e) => setEditNames({ ...editNames, [toy.id]: e.target.value })} style={{ margin: 0, maxWidth: '185px' }} />
                <input type="number" value={editPrices[toy.id] !== undefined ? editPrices[toy.id] : toy.price} onChange={(e) => setEditPrices({ ...editPrices, [toy.id]: e.target.value })} style={{ margin: 0, maxWidth: '85px' }} />
                <input type="number" value={editStocks[toy.id] !== undefined ? editStocks[toy.id] : (toy.stock || 20)} onChange={(e) => setEditStocks({ ...editStocks, [toy.id]: e.target.value })} style={{ margin: 0, maxWidth: '85px' }} />
                <input type="file" accept="image/*" onChange={(e) => setEditImages({ ...editImages, [toy.id]: e.target.files[0] })} style={{ maxWidth: '185px' }} />
                <button className="hero-btn" style={{ background: '#d19c97', color: '#fff', padding: '10px 15px' }} onClick={() => handleUpdateProduct(toy)}>Update</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'customermanagement' && (
          <div className="panel-box">
            <div className="section-title">— Customer Management (Registered Users) —</div>
            {customersList.length === 0 ? <p>No customers registered yet.</p> : customersList.map((c) => (
              <div key={c.id} style={{ padding: '14px', border: '1px solid #edf1ff', marginBottom: '10px', background: '#fdf6f5', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div><strong>ID #{c.id}:</strong> {c.name}</div>
                <div><strong>Email:</strong> {c.email}</div>
                <div><strong>Joined:</strong> {c['created_at']}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'ordermanagement' && (
          <div className="panel-box">
            <div className="section-title">— Order Management (All Orders) —</div>
            {savedBills.length === 0 ? <p>No orders found.</p> : savedBills.map((b) => {
              const list = typeof b.items === 'string' ? JSON.parse(b.items) : b.items;
              const text = list.map((x) => `${x.name} (x${x.qty}) - Rs.${x.total}`).join(', ');
              return (
                <div key={b.id} style={{ padding: '14px', border: '1px solid #edf1ff', marginBottom: '10px', background: '#fdf6f5' }}>
                  <div>Order ID: #{b.id} | Customer: {b.customer_name} ({b['customer_email'] || 'Store'})</div>
                  <div style={{ margin: '5px 0', color: '#555' }}>Purchased: {text}</div>
                  <div>Total Paid: Rs.{b['total_amount']} | Date: {b['created_at']}</div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="panel-box">
            <div className="section-title">— Change Username & Password —</div>
            <form onSubmit={handleChangeCredentials}>
              <label><strong>New Username:</strong></label><br />
              <input type="text" value={newAdminUser} onChange={(e) => setNewAdminUser(e.target.value)} required /><br />
              <label><strong>New Password:</strong></label><br />
              <input type="password" value={newAdminPass} onChange={(e) => setNewAdminPass(e.target.value)} required style={{ width: '100%', maxWidth: '320px', padding: '10px', margin: '6px 0 18px 0', border: '1px solid #d1d5db' }} /><br />
              <button type="submit" className="hero-btn" style={{ background: '#d19c97', color: '#fff' }}>Save New Credentials</button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
