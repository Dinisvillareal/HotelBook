
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';

// Components
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLayout from './components/AdminLayout';
import CustomerLayout from './components/CustomerLayout';

// Admin Pages
import Overview from './pages/Overview';
import CreateReservation from './pages/CreateReservation';
import ManageRooms from './pages/ManageRooms';
import ManageReservations from './pages/ManageReservations';
import ManagePrices from './pages/ManagePrices';
import RegisterStaff from './pages/RegisterStaff';

// Customer Pages
import CustomerOverview from './pages/CustomerOverview';
import CustomerReservations from './pages/CustomerReservations';
import CustomerFavorites from './pages/CustomerFavorites';

// Shared Pages
import UserProfile from './pages/UserProfile';


// ==========================================
// AXIOS RESPONSE INTERCEPTOR
// ==========================================

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear expired authentication information
      sessionStorage.removeItem('jwtToken');
      sessionStorage.removeItem('userRole');

      // Redirect to login
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);


// ==========================================
// PROTECTED ROUTE
// ==========================================

function ProtectedRoute({ children, allowedRoles }) {
  const token = sessionStorage.getItem('jwtToken');
  const userRole = sessionStorage.getItem('userRole');

  // Check if the user is logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Check if the user's role is authorized
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/customer/rooms" replace />;
  }

  return children;
}


// ==========================================
// MAIN APP
// ==========================================

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ========================================== */}
        {/* PUBLIC ROUTES */}
        {/* ========================================== */}

        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />


        {/* ========================================== */}
        {/* ADMIN & STAFF ROUTES */}
        {/* ========================================== */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['Admin', 'FrontDesk']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* Admin Dashboard */}
          <Route index element={<Overview />} />

          {/* Reservation Management */}
          <Route path="book-room" element={<CreateReservation />} />

          <Route path="rooms" element={<ManageRooms />} />

          <Route path="reservations" element={<ManageReservations />} />

          {/* Admin Only Pages */}
          <Route
            path="prices"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <ManagePrices />
              </ProtectedRoute>
            }
          />

          <Route
            path="staff"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <RegisterStaff />
              </ProtectedRoute>
            }
          />

          {/* Shared Admin & Staff Page */}
          <Route path="profile" element={<UserProfile />} />

        </Route>


        {/* ========================================== */}
        {/* CUSTOMER ROUTES */}
        {/* ========================================== */}

        <Route
          path="/customer"
          element={
            <ProtectedRoute allowedRoles={['Customer']}>
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          {/* Customer Dashboard */}
          <Route index element={<CustomerOverview />} />

          {/* Customer Pages */}
          <Route path="book" element={<CreateReservation />} />

          <Route path="reservations" element={<CustomerReservations />} />

          <Route path="favorites" element={<CustomerFavorites />} />

          <Route path="profile" element={<UserProfile />} />

        </Route>


        {/* ========================================== */}
        {/* FALLBACK ROUTE */}
        {/* ========================================== */}

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
