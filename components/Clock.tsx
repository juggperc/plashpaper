"use client";

import React, { useState, useEffect } from "react";
import { GlassCard } from "./GlassCard";
import { cn } from "@/lib/utils";

export function Clock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 animate-pulse opacity-50">
        <div className="h-32 w-96 bg-white/10 rounded-xl"></div>
        <div className="h-8 w-64 bg-white/10 rounded-full"></div>
      </div>
    );
  }

  // Format time
  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");

  // Format date: "Tuesday, 25 November 2025"
  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const dateString = time.toLocaleDateString(undefined, dateOptions);

  return (
    <div className="flex flex-col items-center text-center z-10 relative">
      <h1 className="text-9xl font-bold tracking-tighter text-white drop-shadow-lg font-sans tabular-nums">
        {hours}:{minutes}<span className="text-4xl align-top opacity-80 font-light ml-1">{seconds}</span>
      </h1>
      <p className="text-2xl md:text-3xl font-medium text-white/90 mt-2 drop-shadow-md">
        {dateString}
      </p>
    </div>
  );
}

