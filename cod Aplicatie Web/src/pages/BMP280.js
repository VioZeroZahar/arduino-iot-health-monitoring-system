// src/pages/BMP280.js
import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase-config';
import Gauge from '../components/Gauge';
import '../styles/BMP280.css';

const VerticalGauge = ({ value, min = 0, max = 4000, unit = 'm' }) => {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '1rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: '50px',
          height: '300px',
          backgroundColor: '#eee',
          border: '2px solid #ccc',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '10px',
        }}>
          <div style={{
            position: 'absolute',
            bottom: 0,
            width: '100%',
            height: `${percentage}%`,
            backgroundColor: '#007bff',
            transition: 'height 0.6s ease-in-out',
          }} />
        </div>
        <div style={{
          marginTop: '0.5rem',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          color: 'white'
        }}>
          {value.toFixed(2)} {unit}
        </div>
      </div>
    </div>
  );
};

const BMP280 = () => {
  const [pressure, setPressure] = useState(0);
  const [altitude, setAltitude] = useState(0);

  useEffect(() => {
    const sensorRef = ref(database, 'senzori');
    const unsubscribe = onValue(sensorRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setPressure(data.presiune);
        setAltitude(data.altitudine);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="bmp-page">
      <div className="bmp-content">
        <h1 style={{ textAlign: 'center' }}>BMP280 - Presiune și Altitudine</h1>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Gauge
            id="pressureGauge"
            title="Presiune"
            min={500}
            max={800}
            value={pressure}
            label="mmHg"
            type="pressure"
          />
          <VerticalGauge
            title="Altitudine"
            value={altitude}
            min={0}
            max={4000}
            unit="m"
          />
        </div>
      </div>
    </div>
  );
};

export default BMP280;
