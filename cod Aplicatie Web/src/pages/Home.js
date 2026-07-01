import React from 'react';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <div className="background-gif" />
      <div className="home-content">
        <h1>Monitorizare Senzori</h1>
        <p>Alege pagina dorită din meniu pentru a vizualiza datele în timp real.</p>
      </div>
    </div>
  );
};

export default Home;
