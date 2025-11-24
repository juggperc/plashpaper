"use client";

import React, { useEffect, useState } from "react";

export function AnalogClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  // Calculate degrees
  const secondDegrees = (seconds / 60) * 360;
  const minuteDegrees = ((minutes + seconds / 60) / 60) * 360;
  const hourDegrees = ((hours % 12 + minutes / 60) / 12) * 360;

  return (
    <div className="w-32 h-32 md:w-40 md:h-40 relative rounded-full border-2 border-white/50 bg-white/10 backdrop-blur-sm shadow-lg flex items-center justify-center mb-6">
      {/* Clock Face Markers */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-2 bg-white/60 rounded-full origin-bottom"
          style={{
            transform: `rotate(${i * 30}deg) translateY(-42px)`,
          }}
        />
      ))}

      {/* Hour Hand */}
      <div
        className="absolute w-1.5 h-10 bg-white rounded-full origin-bottom z-10"
        style={{
            bottom: "50%",
            transform: `rotate(${hourDegrees}deg)`,
            transition: "transform 0.1s cubic-bezier(0.4, 2.08, 0.55, 0.44)"
        }}
      />
      
      {/* Minute Hand */}
      <div
        className="absolute w-1 h-14 bg-white/90 rounded-full origin-bottom z-20"
        style={{
            bottom: "50%",
            transform: `rotate(${minuteDegrees}deg)`,
            transition: "transform 0.1s cubic-bezier(0.4, 2.08, 0.55, 0.44)"
        }}
      />

      {/* Second Hand */}
      <div
        className="absolute w-0.5 h-16 bg-pink-300 rounded-full origin-bottom z-30"
        style={{
            bottom: "50%",
            transform: `rotate(${secondDegrees}deg)`,
            transition: "transform 0.1s cubic-bezier(0.4, 2.08, 0.55, 0.44)"
        }}
      />
      
      {/* Center Dot */}
      <div className="absolute w-3 h-3 bg-white rounded-full z-40 shadow-md" />
    </div>
  );
}

