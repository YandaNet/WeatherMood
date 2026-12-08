import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WeatherIcon, { getWeatherInfo } from './WeatherIcon';
import { useTheme } from '../context/ThemeContext';

const formatDateUk = (isoDate) => {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return dateObj.toLocaleDateString('uk-UA', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
};

export default function DailyCard({ item, unitSymbol }) {
  const { colors } = useTheme();
  const { label } = getWeatherInfo(item.weatherCode);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={styles.dateBlock}>
        <Text style={[styles.dateText, { color: colors.text }]}>
          {formatDateUk(item.date)}
        </Text>
        <Text style={[styles.descText, { color: colors.subText }]} numberOfLines={1}>
          {label}
        </Text>
      </View>

      <WeatherIcon code={item.weatherCode} size={26} />

      <View style={styles.tempsBlock}>
        <Text style={[styles.minTemp, { color: colors.subText }]}>
          мін {Math.round(item.minTemp)}{unitSymbol}
        </Text>
        <Text style={[styles.maxTemp, { color: colors.text }]}>
          макс {Math.round(item.maxTemp)}{unitSymbol}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  dateBlock: {
    flex: 1.3,
    paddingRight: 8,
  },
  dateText: {
    fontSize: 15,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  descText: {
    fontSize: 12,
    marginTop: 2,
  },
  tempsBlock: {
    flex: 1,
    alignItems: 'flex-end',
  },
  minTemp: {
    fontSize: 13,
  },
  maxTemp: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
});