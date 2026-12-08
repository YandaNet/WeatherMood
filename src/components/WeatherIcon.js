import React from 'react';
import { Text, StyleSheet } from 'react-native';

const WMO_MAP = {
  0: { icon: '☀️', label: 'Ясно' },
  1: { icon: '🌤️', label: 'Переважно ясно' },
  2: { icon: '⛅', label: 'Мінлива хмарність' },
  3: { icon: '☁️', label: 'Похмуро' },
  45: { icon: '🌫️', label: 'Туман' },
  48: { icon: '🌫️', label: 'Туман' },
  51: { icon: '🌦️', label: 'Мряка' },
  53: { icon: '🌦️', label: 'Мряка' },
  55: { icon: '🌦️', label: 'Мряка' },
  56: { icon: '🌧️', label: 'Крижана мряка' },
  57: { icon: '🌧️', label: 'Крижана мряка' },
  61: { icon: '🌧️', label: 'Дощ (слабкий, помірний, сильний)' },
  63: { icon: '🌧️', label: 'Дощ (слабкий, помірний, сильний)' },
  65: { icon: '🌧️', label: 'Дощ (слабкий, помірний, сильний)' },
  66: { icon: '🌨️', label: 'Крижаний дощ' },
  67: { icon: '🌨️', label: 'Крижаний дощ' },
  71: { icon: '❄️', label: 'Снігопад (слабкий, помірний, сильний)' },
  73: { icon: '❄️', label: 'Снігопад (слабкий, помірний, сильний)' },
  75: { icon: '❄️', label: 'Снігопад (слабкий, помірний, сильний)' },
  77: { icon: '🌨️', label: 'Снігові зерна' },
  80: { icon: '🌦️', label: 'Зливовий дощ' },
  81: { icon: '🌦️', label: 'Зливовий дощ' },
  82: { icon: '🌦️', label: 'Зливовий дощ' },
  85: { icon: '❄️', label: 'Снігова злива' },
  86: { icon: '❄️', label: 'Снігова злива' },
  95: { icon: '⛈️', label: 'Гроза' },
  96: { icon: '⛈️', label: 'Гроза з градом' },
  99: { icon: '⛈️', label: 'Гроза з градом' },
};

export const getWeatherInfo = (code) => {
  return WMO_MAP[code] || { icon: '🌡️', label: 'Невідомі погодні умови' };
};

export default function WeatherIcon({ code, size = 28 }) {
  const { icon } = getWeatherInfo(code);
  return <Text style={[styles.icon, { fontSize: size }]}>{icon}</Text>;
}

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});