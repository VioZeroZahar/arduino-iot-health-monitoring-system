import React, { useEffect, useState } from 'react';
import { auth } from '../firebase-config';
import { updatePassword, updateProfile } from 'firebase/auth';
import { toast } from 'react-toastify';
import '../styles/Account.css';

const Account = () => {
  const user = auth.currentUser;
  const [email, setEmail] = useState(user?.email || '');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (user?.displayName) {
      const [first, ...rest] = user.displayName.split(' ');
      setFirstName(first);
      setLastName(rest.join(' '));
    }
  }, [user]);

  const handlePasswordChange = async () => {
    try {
      await updatePassword(user, newPassword);
      toast.success("Parola a fost actualizată cu succes!");
      setNewPassword('');
    } catch (error) {
      toast.error("Eroare la schimbarea parolei: " + error.message);
    }
  };

  const handleNameUpdate = async () => {
    try {
      await updateProfile(user, {
        displayName: `${firstName} ${lastName}`.trim()
      });
      toast.success("Numele a fost actualizat!");
      setEditing(false);
    } catch (error) {
      toast.error("Eroare la actualizarea numelui.");
    }
  };

  return (
    <div className="account-page">
      <div className="auth-container">
        <h2>Salut, {firstName || 'utilizator'}!</h2>
        <p>Email: <strong>{email}</strong></p>

        {editing ? (
          <>
            <input
              type="text"
              placeholder="Prenume"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Nume"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <button onClick={handleNameUpdate}>Salvează</button>
          </>
        ) : (
          <button onClick={() => setEditing(true)}>Editează numele</button>
        )}

        <hr />
        <h3>Schimbă parola</h3>
        <input
          type="password"
          placeholder="Noua parolă"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button onClick={handlePasswordChange}>Actualizează parola</button>
      </div>
    </div>
  );
};

export default Account;
