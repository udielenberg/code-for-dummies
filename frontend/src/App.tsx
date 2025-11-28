import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import PaymentOverview from './components/PaymentOverview';
import CreatePayment from './components/CreatePayment';
import PaymentDetails from './components/PaymentDetails';
import './App.css';

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({
  children,
}) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/payments"
        element={
          <PrivateRoute>
            <PaymentOverview />
          </PrivateRoute>
        }
      />
      <Route
        path="/payments/create"
        element={
          <PrivateRoute>
            <CreatePayment />
          </PrivateRoute>
        }
      />
      <Route
        path="/payments/:paymentId"
        element={
          <PrivateRoute>
            <PaymentDetails />
          </PrivateRoute>
        }
      />
      <Route path="/" element={<Navigate to="/payments" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
