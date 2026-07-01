// src/components/Gauge.js
import React, { useEffect, useRef } from 'react';

const Gauge = ({ id, title, min, max, value, label, type, orientation = 'horizontal' }) => {
  const gaugeRef = useRef(null);

  useEffect(() => {
    if (window.JustGage && gaugeRef.current && !gaugeRef.current.gauge) {
      let levelColors;

      if (type === 'temperature') {
        levelColors = ["#00FF00", "#FFFF00", "#FF0000"];
      } else if (type === 'humidity') {
        levelColors = ["#add8e6", "#4682b4", "#00008b"];
      } else if (type === 'pressure') {
        levelColors = ["#00FF00", "#FFFF00", "#FF0000"];
      } else if (type === 'altitude') {
        levelColors = ["#00FF00", "#FFA500", "#8B0000"];
      } else {
        levelColors = ["#00FF00", "#FF9900", "#FF0000"];
      }

      const g = new window.JustGage({
        id,
        value,
        min,
        max,
        title,
        label,
        levelColors: levelColors,
        gaugeWidthScale: 0.6,
        pointer: true,
        pointerOptions: {
          toplength: -10,
          bottomlength: 10,
          strokeWidth: 3,
          color: '#8e8e93'
        },
        gaugeColor: '#f4f4f4',
        customSectors: [],
        humanFriendly: true,
        reverse: orientation === 'vertical', // cheie pentru stil vertical
        donut: orientation === 'vertical',   // să fie vertical și ca bară
        hideInnerShadow: true,
        refreshAnimationTime: 1000,
        refreshAnimationType: "bounce"
      });

      gaugeRef.current.gauge = g;
    } else if (gaugeRef.current && gaugeRef.current.gauge) {
      gaugeRef.current.gauge.refresh(value);
    }
  }, [id, title, min, max, value, label, type, orientation]);

  const style = orientation === 'vertical'
    ? { width: '120px', height: '300px', transform: 'rotate(-90deg)', margin: '1rem' }
    : { width: '250px', height: '200px', margin: '1rem' };

  return <div id={id} ref={gaugeRef} style={style} />;
};

export default Gauge;
