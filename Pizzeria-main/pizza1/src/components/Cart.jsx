import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import CartCard from "./CartCard";
import { jwtDecode } from "jwt-decode";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalQuantity, setTotalQuantity] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [selectedChef, setSelectedChef] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);


  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Please login to access your cart.");
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    fetchCartItems();
    const chef = localStorage.getItem("selectedChef");
    setSelectedChef(chef);
  }, []);

  const fetchCartItems = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:4500/cartdetails');
      const data = await res.json();
      setCartItems(data);

      let price = 0;
      let quantity = 0;
      data.forEach(item => {
        quantity += item.quantity;
        price += item.quantity * item.price;
      });

      setTotalPrice(price);
      setTotalQuantity(quantity);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const isValidPhone = (phone) => {
    return /^\+?[0-9]{10,15}$/.test(phone);
  };

  // const handleCheckout = async () => {
  //   const token = localStorage.getItem('token');
  //   if (!token) {
  //     alert("Please login to place an order.");
  //     navigate('/login');
  //     return;
  //   }

  //   const username = jwtDecode(token).username;

  //   if (!address.trim()) {
  //     alert("Please enter your delivery address.");
  //     return;
  //   }

  //   if (!phoneNumber.trim()) {
  //     alert("Please enter your phone number.");
  //     return;
  //   }

  //   if (!isValidPhone(phoneNumber.trim())) {
  //     alert("📵 Please enter a valid phone number (10–15 digits, numbers only).");
  //     return;
  //   }

  //   try {
  //     await axios.post('http://localhost:4500/checkout', {
  //       username,
  //       items: cartItems,
  //       selectedChef: selectedChef || null,
  //       deliveryAddress: address.trim(),
  //       phoneNumber: phoneNumber.trim()
  //     });

  //     localStorage.removeItem("selectedChef");
  //     setCartItems([]);
  //     setTotalPrice(0);
  //     setTotalQuantity(0);
  //     setAddress("");
  //     setPhoneNumber("");
  //     setShowSuccessPopup(true);
  //   } catch (error) {
  //     console.error("Checkout error:", error);
  //     alert("Something went wrong while placing the order.");
  //   }
  // };
  const handleCheckout = async () => {
  if (isPlacingOrder) return;
  setIsPlacingOrder(true);

  const token = localStorage.getItem('token');
  if (!token) {
    alert("Please login to place an order.");
    navigate('/login');
    setIsPlacingOrder(false);
    return;
  }

  const username = jwtDecode(token).username;
  const selectedChef = localStorage.getItem("selectedChef");

  if (!address.trim()) {
    alert("Please enter your delivery address.");
    setIsPlacingOrder(false);
    return;
  }

  if (!phoneNumber.trim()) {
    alert("Please enter your phone number.");
    setIsPlacingOrder(false);
    return;
  }

  if (!isValidPhone(phoneNumber.trim())) {
    alert("📵 Please enter a valid phone number (10–15 digits, numbers only).");
    setIsPlacingOrder(false);
    return;
  }

  try {
    await axios.post('http://localhost:4500/checkout', {
      username,
      items: cartItems,
      selectedChef: selectedChef || null,
      deliveryAddress: address.trim(),
      phoneNumber: phoneNumber.trim()
    });

    localStorage.removeItem("selectedChef");
    setCartItems([]);
    setTotalPrice(0);
    setTotalQuantity(0);
    setAddress("");
    setPhoneNumber("");
    setShowSuccessPopup(true);
  } catch (error) {
    console.error("Checkout error:", error);
    alert("Something went wrong while placing the order.");
  } finally {
    setIsPlacingOrder(false);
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

  return (
    <div className="container mt-4">
      {loading ? (
        <div className="text-center">
          <h4>Loading cart...</h4>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="text-center">
          <h1 className="text-danger fst-italic">Cart is Empty</h1>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            {cartItems.map(item => (
              <div key={item.id} className="mb-3">
                <CartCard
                  pizza={item}
                  removeButton={() => handleRemove(item)}
                  totalPrice={totalPrice}
                  totalQuantity={totalQuantity}
                  IncButton={() => handleIncrement(item)}
                  DecButton={() => handleDecrement(item)}
                />
              </div>
            ))}
          </div>

          <div className="col-lg-4 d-flex align-items-start justify-content-center">
            <div className="card shadow p-4 w-100">
              <h2 className="text-center text-danger border-bottom pb-2">Cart Summary</h2>
              <h4 className="mt-3">Total Price: <span className="text-success">₹{totalPrice}</span></h4>
              <h4>Total Quantity: <span className="text-primary">{totalQuantity}</span></h4>

              <div className="mt-4">
                <h6>Selected Chef:</h6>
                <p className="text-muted">{selectedChef || "No chef selected"}</p>
              </div>

              <div className="mt-3">
                <label className="form-label fw-bold">Delivery Address</label>
                <textarea
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows="2"
                  required
                ></textarea>
              </div>

              <div className="mt-3">
                <label className="form-label fw-bold">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g. +919876543210"
                  pattern="^\+?[0-9]{10,15}$"
                  required
                />
              </div>

              <div className="d-grid mt-4">
  <button
    className="btn btn-warning fw-bold"
    onClick={handleCheckout}
    disabled={
      loading ||
      cartItems.length === 0 ||
      !address.trim() ||
      !phoneNumber.trim() ||
      !isValidPhone(phoneNumber.trim()) ||
      isPlacingOrder
    }
  >
    {isPlacingOrder ? (
      <>
        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Placing Order...
      </>
    ) : (
      "Order Now"
    )}
  </button>
</div>

            </div>
          </div>
        </div>
      )}

      {/* ✅ Success Popup Modal */}
      {showSuccessPopup && (
        <div className="popup-overlay">
          <div className="popup-content p-4 bg-light shadow rounded text-center">
            <h4 className="text-success">Order placed successfully!</h4>
            <button
              className="btn btn-primary mt-3"
              onClick={() => {
                setShowSuccessPopup(false);
                navigate('/orders');
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}

      <style>
        {`
          .popup-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
          }

          .popup-content {
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            text-align: center;
          }
        `}
      </style>
    </div>
  );
};

export default Cart;


