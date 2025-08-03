import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from './logo.png';
import ShoppingCart from '@mui/icons-material/ShoppingCart';
import axios from 'axios';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation(); // 👈 to track current page
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:4500/clearcart');
      localStorage.clear();
      navigate('/login');
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Error logging out. Please try again.");
    }
  };

  // Page data excluding Home
  const navPages = [
    { path: '/orderpizza', label: 'Order Pizza' },
    { path: '/buildpizza', label: 'Build Pizza' },
    { path: '/chefs', label: 'Chefs' },
    { path: '/orders', label: 'My Orders', authOnly: true }
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-3" to="/">
          <img src={logo} height={50} alt="Pizzeria Logo" />
          <span className="h3 text-white fw-bold m-0" style={{ fontSize: '2rem' }}>
            Pizzeria
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navPages.map(({ path, label, authOnly }) => {
              if (authOnly && !isLoggedIn) return null;

              const isActive = location.pathname === path;

              return (
                <li key={path} className="nav-item">
                  <Link
                    className={`nav-link fw-semibold ${
                      isActive ? 'text-white border-bottom border-white' : 'text-secondary'
                    }`}
                    to={path}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {isLoggedIn && (
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link
                  to="/track-orders"
                  className={`nav-link fw-semibold ${
                    location.pathname === '/track-orders'
                      ? 'text-white border-bottom border-white'
                      : 'text-secondary'
                  }`}
                >
                  Track Orders
                </Link>
              </li>
            </ul>
          )}

          <div className="d-flex align-items-center ms-auto">
            <Link to="/cart" className="btn btn-warning me-3">
              <ShoppingCart /> Cart
            </Link>
            {isLoggedIn ? (
              <button className="btn btn-outline-light" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light me-2">Login</Link>
                <Link to="/register" className="btn btn-outline-light">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;

