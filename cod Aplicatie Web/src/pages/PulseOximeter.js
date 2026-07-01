import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase-config';
import Gauge from '../components/Gauge';
import '../styles/PulseOximeter.css';

const PulseOximeter = () => {
  const [pulse, setPulse] = useState(0);
  const [saturation, setSaturation] = useState(0);

  useEffect(() => {
    const sensorRef = ref(database, 'senzori');
    const unsubscribe = onValue(sensorRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setPulse(data.puls ?? 0);
        setSaturation(data.spo2 ?? 0); // <-- modificat din "saturatie" în "spo2"
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="pulse-page">
      <div className="pulse-content">
        <h1 style={{ textAlign: 'center' }}>Puls & Saturatie</h1>
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '2rem' }}>
          <Gauge id="pulseGauge" title="Puls (bpm)" min={40} max={180} value={pulse} label="bpm" />
          <Gauge id="saturationGauge" title="Saturatie (%)" min={70} max={100} value={saturation} label="%" />
        </div>
      </div>
    </div>
  );
};

export default PulseOximeter;
