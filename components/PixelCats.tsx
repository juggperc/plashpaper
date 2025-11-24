"use client";

import React, { useEffect, useRef, useState } from "react";

interface Cat {
  id: number;
  x: number;
  y: number;
  speed: number;
  direction: 1 | -1; // 1 = right, -1 = left
  color: string;
  scale: number;
  wobblePhase: number;
}

const CAT_COLORS = ["#e2e8f0", "#cbd5e1", "#94a3b8", "#f8fafc"];
const NUM_CATS = 5;

// Simple pixel cat SVG
const CatSVG = ({ color }: { color: string }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pixelated drop-shadow-lg"
    style={{ color }}
  >
    {/* Body */}
    <rect x="8" y="18" width="16" height="8" fill="currentColor" />
    {/* Head */}
    <rect x="20" y="14" width="8" height="8" fill="currentColor" />
    {/* Ears */}
    <rect x="20" y="12" width="2" height="2" fill="currentColor" />
    <rect x="26" y="12" width="2" height="2" fill="currentColor" />
    {/* Legs */}
    <rect x="8" y="26" width="2" height="4" fill="currentColor" />
    <rect x="12" y="26" width="2" height="4" fill="currentColor" />
    <rect x="20" y="26" width="2" height="4" fill="currentColor" />
    <rect x="24" y="26" width="2" height="4" fill="currentColor" />
    {/* Tail */}
    <rect x="4" y="14" width="4" height="4" fill="currentColor" />
    <rect x="2" y="10" width="2" height="4" fill="currentColor" />
    
    {/* Eyes (Black) */}
    <rect x="22" y="16" width="1" height="1" fill="#000000" />
    <rect x="26" y="16" width="1" height="1" fill="#000000" />
  </svg>
);

export function PixelCats({ paused }: { paused: boolean }) {
  const [cats, setCats] = useState<Cat[]>([]);
  const catsDataRef = useRef<Cat[]>([]);
  const catElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const requestRef = useRef<number | null>(null);

  // Initialize cats data
  useEffect(() => {
    const initialCats: Cat[] = Array.from({ length: NUM_CATS }).map((_, i) => ({
      id: i,
      x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
      y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
      speed: 0.5 + Math.random() * 1.0,
      direction: Math.random() > 0.5 ? 1 : -1,
      color: CAT_COLORS[Math.floor(Math.random() * CAT_COLORS.length)],
      scale: 2 + Math.random(), // Scale 2x - 3x
      wobblePhase: Math.random() * Math.PI * 2,
    }));
    setCats(initialCats);
    catsDataRef.current = initialCats;
  }, []);

  const updateCats = () => {
    const { innerWidth, innerHeight } = window;

    catsDataRef.current.forEach((cat, index) => {
      const el = catElementsRef.current[index];
      if (!el) return;

      // Update position
      let newX = cat.x + cat.speed * cat.direction;
      let newDirection: 1 | -1 = cat.direction;
      let newY = cat.y;

      // Bounce off horizontal edges with padding
      if (newX < -50) {
        newX = -50;
        newDirection = 1;
      } else if (newX > innerWidth + 50) {
        newX = innerWidth + 50;
        newDirection = -1;
      }

      // Random direction change chance (very low)
      if (Math.random() < 0.002) {
        newDirection = newDirection === 1 ? -1 : 1;
      }

      // Update state ref
      cat.x = newX;
      cat.direction = newDirection;
      
      // Apply to DOM
      el.style.transform = `translate3d(${newX}px, ${newY}px, 0) scaleX(${newDirection}) scale(${cat.scale})`;
    });

    if (!paused) {
      requestRef.current = requestAnimationFrame(updateCats);
    }
  };

  useEffect(() => {
    if (!paused && cats.length > 0) {
      requestRef.current = requestAnimationFrame(updateCats);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [paused, cats]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {cats.map((cat, index) => (
        <div
          key={cat.id}
          ref={(el) => { catElementsRef.current[index] = el; }}
          className="absolute will-change-transform transition-opacity duration-1000"
          style={{
            top: 0,
            left: 0,
            transform: `translate3d(${cat.x}px, ${cat.y}px, 0) scaleX(${cat.direction}) scale(${cat.scale})`,
          }}
        >
           <div className="animate-bounce" style={{ animationDuration: `${0.8 / cat.speed}s` }}>
            <CatSVG color={cat.color} />
           </div>
        </div>
      ))}
    </div>
  );
}
