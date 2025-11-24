"use client";

import React, { useEffect, useState } from "react";
import { GlassCard } from "./GlassCard";
import {
  Sun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Loader2,
  MapPin,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface WeatherData {
  temperature: number;
  weatherCode: number;
  condition: string;
  locationName: string;
}

const DEFAULT_LOCATION = {
  lat: -37.8136,
  lon: 144.9631,
  name: "Melbourne, AU",
};

export function WeatherCard({ visible = true }: { visible?: boolean }) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Map WMO codes to icons and labels
  const getWeatherInfo = (code: number) => {
    if (code === 0) return { icon: Sun, label: "Clear Sky" };
    if (code >= 1 && code <= 3) return { icon: Cloud, label: "Cloudy" };
    if (code === 45 || code === 48) return { icon: CloudFog, label: "Fog" };
    if (code >= 51 && code <= 57) return { icon: CloudDrizzle, label: "Drizzle" };
    if (code >= 61 && code <= 67) return { icon: CloudRain, label: "Rain" };
    if (code >= 71 && code <= 77) return { icon: CloudSnow, label: "Snow" };
    if (code >= 80 && code <= 82) return { icon: CloudRain, label: "Showers" };
    if (code >= 85 && code <= 86) return { icon: CloudSnow, label: "Snow Showers" };
    if (code >= 95 && code <= 99) return { icon: CloudLightning, label: "Thunderstorm" };
    return { icon: Cloud, label: "Unknown" };
  };

  const fetchWeather = async (lat: number, lon: number, locationName: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch weather");
      }

      const data = await response.json();
      const current = data.current;
      const info = getWeatherInfo(current.weather_code);

      setWeather({
        temperature: current.temperature_2m,
        weatherCode: current.weather_code,
        condition: info.label,
        locationName,
      });
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
      setError("Unable to load weather");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Try geolocation first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(
            position.coords.latitude,
            position.coords.longitude,
            "Your Location"
          );
        },
        (err) => {
          console.warn("Geolocation denied or failed, using default", err);
          fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon, DEFAULT_LOCATION.name);
        }
      );
    } else {
      fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon, DEFAULT_LOCATION.name);
    }

    // Refresh every 15 minutes
    const interval = setInterval(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              (position) => {
                fetchWeather(
                  position.coords.latitude,
                  position.coords.longitude,
                  "Your Location"
                );
              },
              () => {
                fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon, DEFAULT_LOCATION.name);
              }
            );
          } else {
            fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon, DEFAULT_LOCATION.name);
          }
    }, 15 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  if (loading && !weather) {
    return (
      <GlassCard className="w-64 h-32 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-white animate-spin" />
      </GlassCard>
    );
  }

  if (error) {
    return (
      <GlassCard className="w-64 h-32 flex flex-col items-center justify-center text-white/80">
        <AlertCircle className="w-8 h-8 mb-2 text-red-300" />
        <span className="text-sm">{error}</span>
      </GlassCard>
    );
  }

  if (!weather) return null;

  const { icon: WeatherIcon } = getWeatherInfo(weather.weatherCode);

  return (
    <GlassCard className="w-auto min-w-[240px] flex flex-col text-white p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center text-sm font-medium opacity-90">
          <MapPin className="w-3 h-3 mr-1" />
          {weather.locationName}
        </div>
        {lastUpdated && (
          <div className="text-[10px] opacity-60">
            {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between mt-2">
        <div className="flex flex-col">
          <span className="text-5xl font-bold tracking-tighter">{Math.round(weather.temperature)}°</span>
          <span className="text-sm font-medium opacity-80 mt-1">{weather.condition}</span>
        </div>
        <WeatherIcon className="w-12 h-12 opacity-90 stroke-[1.5]" />
      </div>
    </GlassCard>
  );
}

