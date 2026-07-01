import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DHT22 from './pages/DHT22';
import BMP280 from './pages/BMP280';
import PulseOximeter from './pages/PulseOximeter';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import ForgotPassword from './pages/ForgotPassword';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <ToastContainer position="bottom-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
		<Route path="/resetare-parola" element={<ForgotPassword />} />
        <Route path="/dht22" element={<PrivateRoute><DHT22 /></PrivateRoute>} />
		<Route path="/account" element={<PrivateRoute><Account /></PrivateRoute>} />
        <Route path="/bmp280" element={<PrivateRoute><BMP280 /></PrivateRoute>} />
        <Route path="/puls" element={<PrivateRoute><PulseOximeter /></PrivateRoute>} />
        <Route path="*" element={<h2 style={{ color: "red", textAlign: "center", marginTop: "3rem" }}>404 - Pagina nu a fost găsită</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
