import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from './Home';
import Pizzas from './Pizzas';
import BuildPizza from './BuildPizza';
import Cart from './Cart';
import Login from './Login';
import Register from './Register';
import OrderHistory from './OrderHistory';
import Chefs from './Chefs';
import Error from './Error';
import ForgotPassword from './ForgotPassword';
import ResetPassword from './ResetPassword';
import ProtectedRoute from '../components/ProtectedRoute';
import TrackOrders from './TrackOrders';

const Router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/orderpizza',
        element: (
          <ProtectedRoute>
            <Pizzas />
          </ProtectedRoute>
        ),
      },
      {
        path: '/buildpizza',
        element: (
          <ProtectedRoute>
            <BuildPizza />
          </ProtectedRoute>
        ),
      },
      {
        path: '/cart',
        element: (
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        ),
      },
      {
        path: '/orders',
        element: (
          <ProtectedRoute>
            <OrderHistory />
          </ProtectedRoute>
        ),
      },
      {
        path: '/chefs',
        element: (
          <ProtectedRoute>
            <Chefs />
          </ProtectedRoute>
        ),
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
      {
        path: '/forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: '/reset-password/:token',
        element: <ResetPassword />,
      },
      {
        path: "/track-orders",
        element: (
          <ProtectedRoute>
            <TrackOrders />
          </ProtectedRoute>
        ),
      },
      
    ],
  },
]);

export default Router;
