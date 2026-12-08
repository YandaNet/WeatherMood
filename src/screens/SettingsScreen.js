import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import {
  loadTemperatureUnit,
  saveTemperatureUnit,
  resetAllSettings,
  DEFAULT_UNIT,
} from '../utils/storage';

export default function SettingsScreen() {
  const { isDark, colors, toggleTheme, resetTheme } = useTheme();
  const [isFahrenheit, setIsFahrenheit] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadTemperatureUnit().then((unit) => {
        if (active) setIsFahrenheit(unit === 'fahrenheit');
      });
      return () => {
        active = false;
      };
    }, [])
  );

  const handleToggleUnit = async (value) => {
    setIsFahrenheit(value);
    await saveTemperatureUnit(value ? 'fahrenheit' : 'celsius');
  };

  const handleReset = () => {
    Alert.alert(
      'Скинути налаштування',
      'Очистити збережене місто, тему та одиниці вимірювання і повернути стандартні значення?',
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Скинути',
          style: 'destructive',
          onPress: async () => {
            await resetAllSettings();
            await resetTheme();
            setIsFahrenheit(DEFAULT_UNIT === 'fahrenheit');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.rowCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.rowTextBlock}>
          <Text style={[styles.title, { color: colors.text }]}>Темна тема</Text>
          <Text style={[styles.subtitle, { color: colors.subText }]}>
            {isDark ? 'Увімкнено (Dark)' : 'Вимкнено (Light)'}
          </Text>
        </View>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFFFFF"
        />
      </View>

      <View
        style={[
          styles.rowCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.rowTextBlock}>
          <Text style={[styles.title, { color: colors.text }]}>
            Одиниці температури (°C / °F)
          </Text>
          <Text style={[styles.subtitle, { color: colors.subText }]}>
            {isFahrenheit ? 'Фаренгейти (°F)' : 'Цельсій (°C)'}
          </Text>
        </View>
        <Switch
          value={isFahrenheit}
          onValueChange={handleToggleUnit}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFFFFF"
        />
      </View>

      <TouchableOpacity
        style={[styles.resetButton, { borderColor: colors.danger }]}
        onPress={handleReset}
      >
        <Text style={[styles.resetText, { color: colors.danger }]}>
          Скинути налаштування
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  rowTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 3,
  },
  resetButton: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  resetText: {
    fontSize: 15,
    fontWeight: '700',
  },
});