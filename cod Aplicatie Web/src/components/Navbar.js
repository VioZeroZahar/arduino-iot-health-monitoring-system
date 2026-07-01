import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase-config';
import { signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import { toast } from 'react-toastify';
import './Navbar.css';

const Navbar = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    await signOut(auth);
    toast.success("Te-ai delogat cu succes!");
    setTimeout(() => {
      setIsLoggingOut(false);
      navigate('/login', { replace: true });
    }, 2000);
  };

  return (
    <nav>
      <ul>
        <li><Link to="/">Acasă</Link></li>
        <li><Link to="/dht22">DHT22 (Temperatură & Umiditate)</Link></li>
        <li><Link to="/bmp280">BMP280 (Presiune)</Link></li>
        <li><Link to="/puls">Puls & Saturatie</Link></li>
        {user && (
          <>
            <li><Link to="/account">Detalii cont</Link></li> {/* ✅ Link nou */}
            <li>
              <button onClick={handleLogout} className="logout-button">Logout</button>
            </li>
          </>
        )}
        {!user && (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
