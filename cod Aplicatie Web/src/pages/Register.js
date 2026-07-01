import React, { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebase-config';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../styles/AuthPage.css'; // CSS comun pentru Login și Register

const Register = () => {
  const [nume, setNume] = useState('');
  const [prenume, setPrenume] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError("Parolele nu coincid.");
      toast.error("Parolele nu coincid.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      
      await updateProfile(userCredential.user, {
        displayName: `${prenume} ${nume}`.trim()
      });

      toast.success("Cont creat cu succes!");
      navigate('/', { replace: true });
    } catch (error) {
      setError(error.message);
      toast.error("Eroare la creare cont.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Creează cont</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Prenume"
            value={prenume}
            onChange={(e) => setPrenume(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Nume"
            value={nume}
            onChange={(e) => setNume(e.target.value)}
            required
          />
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
          <input
            type="password"
            placeholder="Confirmă parola"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit">Creează cont</button>
        </form>
        <p>
          Ai deja cont? <Link to="/login">Autentifică-te</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
