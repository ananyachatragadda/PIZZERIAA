import { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const TrackOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const { username } = jwtDecode(token);
      fetchOrders(username);
    }
  }, []);

  const fetchOrders = async (username) => {
    try {
      const res = await axios.get(`http://localhost:4500/track/${username}`);
      setOrders(res.data);
    } catch (error) {
      console.error("Failed to fetch tracked orders:", error);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🛵 Track Your Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(order => (
          <div className="card mb-3 p-3" key={order._id}>
            <h5>Status: <span className="text-info">{order.status}</span></h5>
            <p>Ordered At: {new Date(order.createdAt).toLocaleString()}</p>
            <p><strong>Items:</strong></p>
            <ul>
              {order.items.map((item, i) => (
                <li key={i}>{item.name} x{item.quantity}</li>
              ))}
            </ul>
            <p><strong>Chef:</strong> {order.selectedChef || 'Not selected'}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default TrackOrders;
