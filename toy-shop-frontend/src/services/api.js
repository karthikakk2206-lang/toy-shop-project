import axios from 'axios';

const API_URL = ['http://', '127.0.0.1', ':8000/api'].join('');

export const toyApi = {
  getProducts: () => axios.get(`${API_URL}/products`),
  updateProduct: (id, formData) =>
    axios.post(`${API_URL}/products/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getCustomers: () => axios.get(`${API_URL}/customers`),
  getBills: (email = null) => {
    const url = email
      ? `${API_URL}/bills?email=${encodeURIComponent(email)}`
      : `${API_URL}/bills`;
    return axios.get(url);
  },
  createBill: (billData) => axios.post(`${API_URL}/bills`, billData),
  registerCustomer: (data) => axios.post(`${API_URL}/customer/register`, data),
  loginCustomer: (data) => axios.post(`${API_URL}/customer/login`, data),
};

