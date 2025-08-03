import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

const Pizzas = () => {
  const [pizzaList, setPizzaList] = useState([]);
  const [message, setMessage] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Please login to view this page.");
      navigate('/login');
    }
  }, [navigate]);

  // Fetch pizzas
  const fetchPizzas = async () => {
    try {
      const response = await fetch('http://localhost:4500/pizzas');
      const data = await response.json();
      setPizzaList(data);
    } catch (error) {
      console.error("Error fetching pizzas", error);
    }
  };

  // Fetch cart items
  const fetchCartItems = async () => {
    try {
      const response = await axios.get('http://localhost:4500/cart');
      setCartItems(response.data);
    } catch (error) {
      console.error('Error fetching cart items', error);
    }
  };

  useEffect(() => {
    fetchPizzas();
    fetchCartItems();
  }, []);

  const handleAddToCart = async (pizza) => {
    try {
      await axios.post('http://localhost:4500/addtocart', {
        ...pizza,
        quantity: 1,
      });
      setMessage(`${pizza.name} added to cart!`);
      fetchCartItems();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error adding pizza to cart', error);
      setMessage('Something went wrong. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleRemove = async (item) => {
    await axios.post('http://localhost:4500/deleteitem', { id: item.id });
    fetchCartItems();
  };

  const handleIncrement = async (item) => {
    await axios.post('http://localhost:4500/inc', item);
    fetchCartItems();
  };

  const handleDecrement = async (item) => {
    if (item.quantity > 1) {
      await axios.post('http://localhost:4500/dec', item);
      fetchCartItems();
    }
  };

  // Helper to get item from cart
  const getCartItem = (pizzaId) => cartItems.find(item => item.id === pizzaId);

  return (
    <div className="container py-5 position-relative">
      <h1 className="text-center text-danger fw-bold mb-4">🍕 Order Your Favorite Pizza</h1>

      {/* Toast Message */}
      {message && (
        <div
          className="alert alert-success position-fixed"
          style={{ bottom: '20px', right: '20px', zIndex: 1000, minWidth: '250px' }}
        >
          {message}
        </div>
      )}

      {pizzaList.length === 0 ? (
        <p className="text-center text-muted">Loading pizzas...</p>
      ) : (
        <div className="row g-4">
          {pizzaList.map((pizza) => {
            const cartItem = getCartItem(pizza.id);
            return (
              <div className="col-md-6 col-lg-4" key={pizza.id}>
                <div className="card shadow-sm h-100 p-3">
                  {pizza.image && (
                    <img
                      src={pizza.image}
                      alt={pizza.name}
                      className="card-img-top rounded mb-3"
                      style={{ height: '180px', objectFit: 'cover' }}
                    />
                  )}
                  <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                      <h4 className="card-title text-primary">{pizza.name}</h4>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className={`badge ${pizza.category === 'Veg' ? 'bg-success' : 'bg-danger'}`}>
                          {pizza.category}
                        </span>
                        <small>{pizza.spicy}</small>
                      </div>
                      <p className="small text-muted mb-2">{pizza.description}</p>
                      <p className="text-muted small mb-1">
                        <strong>Ingredients:</strong> {pizza.ingredients}
                      </p>
                      <p className="text-muted small mb-0">
                        <strong>Toppings:</strong> {pizza.toppings}
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <h5 className="mb-0 text-success">₹ {pizza.price}</h5>
                      {cartItem ? (
                        <div className="d-flex align-items-center gap-2">
                          <button className="btn btn-secondary btn-sm" onClick={() => handleDecrement(cartItem)}>-</button>
                          <span>{cartItem.quantity}</span>
                          <button className="btn btn-secondary btn-sm" onClick={() => handleIncrement(cartItem)}>+</button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => handleRemove(cartItem)}>Remove</button>
                        </div>
                      ) : (
                        <button className="btn btn-warning" onClick={() => handleAddToCart(pizza)}>
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Pizzas;
