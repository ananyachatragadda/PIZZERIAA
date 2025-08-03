import { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [username, setUsername] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to view order history');
      window.location.href = '/login';
      return;
    }

    try {
      const decoded = jwtDecode(token);
      if (!decoded.username) throw new Error('Username not found in token');

      const user = decoded.username;
      setUsername(user);
      fetchOrders(user, token);
    } catch (err) {
      console.error("Failed to decode token or fetch orders:", err);
      alert("Session expired. Please log in again.");
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
  }, []);

  const fetchOrders = async (username, token) => {
    try {
      const response = await axios.get(`http://localhost:4500/orders/${username}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setOrders(response.data);
    } catch (error) {
      console.error("Failed to fetch order history", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary">Order History for {username}</h2>

      {orders.length === 0 ? (
        <h4 className="text-center mt-5 text-muted">No orders placed yet.</h4>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="card mb-4 shadow">
            <div className="card-header bg-dark text-white">
              Order Placed on {new Date(order.createdAt).toLocaleString()}
            </div>
            <div className="card-body">
              {order.items.map((item, index) => (
                <div key={index} className="mb-2">
                  <strong>{item.name}</strong> ({item.quantity}) — ₹{item.price * item.quantity}
                  {Array.isArray(item.toppings) && item.toppings.length > 0 && (
                    <div className="text-muted">
                      Toppings: {item.toppings.join(', ')}
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-3">
                <strong>Selected Chef:</strong>{' '}
                {order.selectedChef ? (
                  <span>{order.selectedChef}</span>
                ) : (
                  <span className="fst-italic text-muted">No chef selected</span>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderHistory;
