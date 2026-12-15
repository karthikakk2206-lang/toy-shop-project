import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CustomerStore from './pages/CustomerStore';
import AdminPortal from './pages/AdminPortal';
import { toyApi } from './services/api';
import './App.css';

const DEFAULT_TOYS = [
  { id: 1, name: 'Ferrari Red Racing Car', price: 40, stock: 20, image: '/images/car1.jpg', description: 'Die-cast metal pull-back racing car toy' },
  { id: 2, name: 'City Police Patrol Car', price: 60, stock: 20, image: '/images/car2.jpg', description: 'Classic police patrol car with siren light' },
  { id: 3, name: 'Yellow Sports Supercar', price: 80, stock: 20, image: '/images/car3.jpg', description: 'Stylish yellow supercar miniature model' },
  { id: 4, name: 'Monster Off-Road Jeep', price: 100, stock: 20, image: '/images/car4.jpg', description: 'Big grip tyres off-road adventure jeep' },
  { id: 5, name: 'Vintage Classic Beetle', price: 50, stock: 20, image: '/images/car5.jpg', description: 'Retro collector edition mini toy car' },
  { id: 6, name: 'Blue Drift Sports Car', price: 70, stock: 20, image: '/images/car6.jpg', description: 'Fast drift wheels sports car for kids' },
];

export default function App() {
  const isAdminRoute = window.location.pathname.toLowerCase().startsWith('/admin');
  const [currentCustomer, setCurrentCustomer] = useState(() => {
    const saved = localStorage.getItem('loggedCustomer');
    return saved ? JSON.parse(saved) : null;
  });

  const [products, setProducts] = useState(DEFAULT_TOYS);
  const [customersList, setCustomersList] = useState([]);
  const [quantities, setQuantities] = useState({ 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1 });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [savedBills, setSavedBills] = useState([]);

  const fetchProducts = () => {
    toyApi.getProducts().then((res) => {
      if (res.data && res.data.length > 0) setProducts(res.data);
    }).catch(() => {});
  };

  const fetchCustomers = () => {
    toyApi.getCustomers().then((res) => setCustomersList(res.data)).catch(() => {});
  };

  const fetchBills = (cust = currentCustomer) => {
    const email = !isAdminRoute && cust ? cust.email : null;
    toyApi.getBills(email).then((res) => setSavedBills(res.data)).catch(() => {});
  };

  useEffect(() => {
    fetchProducts();
    fetchBills();
    if (isAdminRoute) fetchCustomers();
  }, []);

  const handleAuthSuccess = (customer) => {
    localStorage.setItem('loggedCustomer', JSON.stringify(customer));
    setCurrentCustomer(customer);
    fetchBills(customer);
    setActiveTab(cart.length > 0 ? 'bill' : 'home');
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedCustomer');
    setCurrentCustomer(null);
    setSavedBills([]);
    setActiveTab('home');
  };

  const updateQty = (id, change, maxStock) => {
    setQuantities((prev) => {
      const next = (prev[id] || 1) + change;
      if (next < 1) return { ...prev, [id]: 1 };
      if (maxStock && next > maxStock) return { ...prev, [id]: maxStock };
      return { ...prev, [id]: next };
    });
  };

  return (
    <div>
      <Header
        isAdminRoute={isAdminRoute}
        currentCustomer={currentCustomer}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setActiveTab={setActiveTab}
        savedBillsCount={savedBills.length}
        cartCount={cart.length}
      />

      {isAdminRoute ? (
        <AdminPortal
          products={products}
          customersList={customersList}
          savedBills={savedBills}
          fetchProducts={fetchProducts}
          fetchCustomers={fetchCustomers}
          fetchBills={fetchBills}
        />
      ) : (
        <CustomerStore
          products={products}
          quantities={quantities}
          updateQty={updateQty}
          searchTerm={searchTerm}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentCustomer={currentCustomer}
          onAuthSuccess={handleAuthSuccess}
          onLogout={handleLogout}
          cart={cart}
          setCart={setCart}
          savedBills={savedBills}
          fetchBills={fetchBills}
          fetchProducts={fetchProducts}
        />
      )}

      <footer className="footer">
        <div>
          © 2026 CarShopper - Miniature Car Toy Store. |{' '}
          <span onClick={() => { window.location.href = '/admin'; }} style={{ cursor: 'pointer', textDecoration: 'underline', color: '#d19c97' }}>
            Admin Login
          </span>
        </div>
      </footer>
    </div>
  );
}
