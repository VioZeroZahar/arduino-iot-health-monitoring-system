// src/pages/ForgotPassword.js
import React, { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase-config';
import { toast } from 'react-toastify';
import '../styles/ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success('Verifică emailul pentru a reseta parola!');
    } catch (error) {
      toast.error('Eroare: ' + error.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Resetare parolă</h2>
        <p>Introdu emailul și îți vom trimite un link de resetare.</p>
        <form onSubmit={handleReset}>
          <input
            type="email"
            placeholder="Adresa de email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Trimite email de resetare</button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;