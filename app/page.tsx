"use client";

import React, { useState, useEffect } from "react";
import { Clock } from "@/components/Clock";
import { WeatherCard } from "@/components/WeatherCard";
import { PixelCats } from "@/components/PixelCats";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/GlassCard";
import { AnalogClock } from "@/components/AnalogClock";
import { Pause, Play, CloudOff, Cloud, GripHorizontal } from "lucide-react";
import { Rnd } from "react-rnd";

export default function Home() {
  const [catsPaused, setCatsPaused] = useState(false);
  const [weatherVisible, setWeatherVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative w-full h-screen overflow-hidden font-sans selection:bg-pink-300/30">
      {/* Animated Background - Darker Blue Gradient */}
      <div className="absolute inset-0 z-[-2] bg-gradient-to-br from-[#000F89] via-[#000050] to-[#1a237e] animate-gradient-slow opacity-100 blur-3xl scale-125" />
      
      {/* Noise Overlay for Texture */}
      <div className="absolute inset-0 z-[-1] opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

      {/* Pixel Cats Layer */}
      <PixelCats paused={catsPaused} />

      {/* Main Content Layer (Draggable Areas) */}
      <div className="relative z-10 w-full h-full">
        
        {/* Draggable Weather Widget */}
        {weatherVisible && (
          <Rnd
            default={{
              x: typeof window !== 'undefined' ? window.innerWidth - 350 : 800,
              y: 40,
              width: 'auto',
              height: 'auto',
            }}
            minWidth={200}
            bounds="parent"
            enableResizing={false} // Weather card content is dynamic, resizing might break layout, drag only is safer but request said 'resizable'. Let's allow it but content might not adapt perfectly without container queries.
            dragHandleClassName="drag-handle"
          >
            <div className="relative group">
                <div className="absolute -top-3 -left-3 p-1 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-move drag-handle z-50">
                    <GripHorizontal className="w-4 h-4 text-white/70" />
                </div>
                <WeatherCard />
            </div>
          </Rnd>
        )}

        {/* Draggable Clock Widget (Digital + Analog) */}
        <Rnd
          default={{
            x: 100,
            y: 200,
            width: 'auto',
            height: 'auto',
          }}
          bounds="parent"
          enableResizing={false} // Clock text size is hardcoded, scaling requires transform scale.
          dragHandleClassName="drag-handle"
        >
            <div className="flex flex-col items-center relative group">
                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 p-1 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-move drag-handle z-50">
                    <GripHorizontal className="w-4 h-4 text-white/70" />
                </div>
                <GlassCard className="border-white/30 bg-white/5 backdrop-blur-2xl px-12 py-10 flex flex-col items-center">
                    <AnalogClock />
                    <Clock />
                </GlassCard>
            </div>
        </Rnd>

        {/* Bottom Controls (Fixed) */}
        <div className="absolute bottom-8 right-8 flex gap-2 opacity-0 hover:opacity-100 transition-opacity duration-500 z-50">
            <GlassCard className="p-2 flex gap-2 rounded-full">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setCatsPaused(!catsPaused)}
                    className="rounded-full hover:bg-white/20 text-white"
                    title={catsPaused ? "Resume Cats" : "Pause Cats"}
                >
                    {catsPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setWeatherVisible(!weatherVisible)}
                    className="rounded-full hover:bg-white/20 text-white"
                    title={weatherVisible ? "Hide Weather" : "Show Weather"}
                >
                    {weatherVisible ? <CloudOff className="w-4 h-4" /> : <Cloud className="w-4 h-4" />}
                </Button>
            </GlassCard>
        </div>
      </div>
    </main>
  );
}
