import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase-config';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../styles/AuthPage.css'; // CSS comun pentru Login și Register

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Autentificare reușită!");
      navigate("/", { replace: true });
    } catch (error) {
      setError(error.message);
      toast.error("Autentificare eșuată!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Autentificare</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Parolă"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>

        <p style={{ marginTop: '1rem' }}>
          Ai uitat parola? <Link to="/resetare-parola">Resetează aici</Link>
        </p>

        <p>
          Nu ai cont? <Link to="/register">Creează cont</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
