import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../firebase-config";
import Gauge from "../components/Gauge";
import "../styles/DHT22.css";

const HUMIDITY_THRESHOLD = 54.0;

const DHT22 = () => {
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [hideTimer, setHideTimer] = useState(null);

  useEffect(() => {
    const tempRef = ref(database, "senzori/temperatura");
    const humRef = ref(database, "senzori/umiditate");

    onValue(tempRef, (snapshot) => {
      setTemperature(snapshot.val());
    });

    onValue(humRef, (snapshot) => {
      const humValue = snapshot.val();
      setHumidity(humValue);

      if (humValue > HUMIDITY_THRESHOLD) {
        setShowAlert(true);
        if (hideTimer) {
          clearTimeout(hideTimer);
          setHideTimer(null);
        }
      } else {
        const timer = setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        setHideTimer(timer);
      }
    });

    return () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
      }
    };
  }, []);

  return (
    <div className="dht22-container">
      <div className="dht22-content">
        <h1>Monitorizare DHT22</h1>
        <div className="gauges-container">
          <Gauge id="temperature-gauge" title="Temperatură" min={-10} max={50} value={temperature || 0} label="°C" type="temperature" />
          <Gauge id="humidity-gauge" title="Umiditate" min={0} max={100} value={humidity || 0} label="%" type="humidity" />
        </div>
        <div className={`transition-all duration-700 ${showAlert ? "opacity-100" : "opacity-0"}`}>
          {showAlert && (
            <div className="alert-warning">Umiditate ridicată! Risc de mucegai!</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DHT22;
