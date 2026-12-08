import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { loadSelectedCity, loadTemperatureUnit } from '../utils/storage';
import WeatherIcon, { getWeatherInfo } from '../components/WeatherIcon';
import DailyCard from '../components/DailyCard';

export default function ForecastScreen() {
  const { colors } = useTheme();

  const [city, setCity] = useState(null);
  const [unit, setUnit] = useState('celsius');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [dailyForecast, setDailyForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  const fetchWeather = useCallback(async (targetCity, targetUnit, isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    setErrorMsg('');

    try {
      const unitParam =
        targetUnit === 'fahrenheit' ? '&temperature_unit=fahrenheit' : '';
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${targetCity.lat}&longitude=${targetCity.lon}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto${unitParam}`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('HTTP error');
      }

      const data = await response.json();

      setCurrentWeather({
        temperature: data.current?.temperature_2m,
        humidity: data.current?.relative_humidity_2m,
        windSpeed: data.current?.wind_speed_10m,
        weatherCode: data.current?.weather_code,
      });

      const times = data.daily?.time || [];
      const codes = data.daily?.weather_code || [];
      const maxTemps = data.daily?.temperature_2m_max || [];
      const minTemps = data.daily?.temperature_2m_min || [];

      const days = times.slice(0, 7).map((date, idx) => ({
        id: date,
        date,
        weatherCode: codes[idx],
        maxTemp: maxTemps[idx],
        minTemp: minTemps[idx],
      }));

      setDailyForecast(days);
    } catch (error) {
      setErrorMsg(
        'Не вдалося завантажити погоду. Перевірте з’єднання з інтернетом та спробуйте ще раз.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const loadPrefsAndFetch = useCallback(
    async (isRefresh = false) => {
      const [savedCity, savedUnit] = await Promise.all([
        loadSelectedCity(),
        loadTemperatureUnit(),
      ]);
      setCity(savedCity);
      setUnit(savedUnit);
      await fetchWeather(savedCity, savedUnit, isRefresh);
    },
    [fetchWeather]
  );

  useFocusEffect(
    useCallback(() => {
      loadPrefsAndFetch(false);
    }, [loadPrefsAndFetch])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadPrefsAndFetch(true);
  };

  if (loading && !currentWeather) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.subText }]}>
          Оновлюємо прогноз погоди...
        </Text>
      </View>
    );
  }

  if (errorMsg && !currentWeather) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
        <Text style={styles.errorEmoji}>📡</Text>
        <Text style={[styles.errorText, { color: colors.text }]}>{errorMsg}</Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.primary }]}
          onPress={() => loadPrefsAndFetch(false)}
        >
          <Text style={styles.buttonText}>Повторити спробу</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const weatherInfo = getWeatherInfo(currentWeather?.weatherCode);

  const renderHeader = () => (
    <View>
      <View
        style={[
          styles.heroCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.cityTitle, { color: colors.text }]}>
          {city?.name || 'Івано-Франківськ'}
        </Text>
        <Text style={[styles.conditionText, { color: colors.subText }]}>
          {weatherInfo.label}
        </Text>

        <View style={styles.tempRow}>
          <WeatherIcon code={currentWeather?.weatherCode} size={54} />
          <Text style={[styles.currentTemp, { color: colors.text }]}>
            {currentWeather?.temperature !== undefined
              ? `${Math.round(currentWeather.temperature)}${unitSymbol}`
              : '--'}
          </Text>
        </View>

        <View style={[styles.metricsRow, { borderTopColor: colors.border }]}>
          <View style={styles.metricItem}>
            <Text style={[styles.metricLabel, { color: colors.subText }]}>
              Вологість
            </Text>
            <Text style={[styles.metricValue, { color: colors.text }]}>
              {currentWeather?.humidity ?? '--'}%
            </Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={[styles.metricLabel, { color: colors.subText }]}>
              Вітер
            </Text>
            <Text style={[styles.metricValue, { color: colors.text }]}>
              {currentWeather?.windSpeed ?? '--'} км/год
            </Text>
          </View>
        </View>
      </View>

      {errorMsg ? (
        <Text style={[styles.inlineError, { color: colors.danger }]}>{errorMsg}</Text>
      ) : null}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Прогноз на 7 днів
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={dailyForecast}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <DailyCard item={item} unitSymbol={unitSymbol} />}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
  },
  errorEmoji: {
    fontSize: 42,
    marginBottom: 10,
  },
  errorText: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 22,
  },
  inlineError: {
    fontSize: 13,
    marginBottom: 10,
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  heroCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    alignItems: 'center',
    marginBottom: 18,
  },
  cityTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  conditionText: {
    fontSize: 15,
    marginTop: 4,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    gap: 14,
  },
  currentTemp: {
    fontSize: 48,
    fontWeight: '800',
  },
  metricsRow: {
    flexDirection: 'row',
    width: '100%',
    borderTopWidth: 1,
    paddingTop: 14,
    justifyContent: 'space-around',
  },
  metricItem: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 13,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
});