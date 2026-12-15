import React from 'react';

export default function Header({
  isAdminRoute,
  currentCustomer,
  searchTerm,
  setSearchTerm,
  setActiveTab,
  savedBillsCount,
  cartCount,
}) {
  return (
    <>
      <div className="top-bar">
        <div>
          {currentCustomer
            ? `Welcome, ${currentCustomer.name} (${currentCustomer.email})`
            : '100% Original Miniature Car Toys'}
        </div>
        <div>{isAdminRoute ? 'ADMIN PANEL' : 'CarShopper Online'}</div>
      </div>

      <header className="main-header">
        <div className="logo-box" onClick={() => { window.location.href = '/'; }}>
          <span className="logo-badge">C</span> CarShopper
        </div>

        {!isAdminRoute && (
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search car toys..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setActiveTab('shop');
              }}
            />
            <button onClick={() => setActiveTab('shop')}>Search</button>
          </div>
        )}

        {!isAdminRoute && (
          <div style={{ display: 'flex', gap: '10px' }}>
            {currentCustomer ? (
              <button className="cart-btn" onClick={() => setActiveTab('myorders')}>
                My Orders ({savedBillsCount})
              </button>
            ) : (
              <button className="cart-btn" onClick={() => setActiveTab('login')}>
                Login / Register
              </button>
            )}
            <button className="cart-btn" onClick={() => setActiveTab('bill')}>
              Cart <span>({cartCount})</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
}
