import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  CITY: 'selectedCity',
  THEME: 'appTheme',
  UNIT: 'temperatureUnit',
};

export const DEFAULT_CITY = {
  name: 'Івано-Франківськ',
  lat: 48.9226,
  lon: 24.7111,
};

export const DEFAULT_UNIT = 'celsius';

export const saveSelectedCity = async (city) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.CITY, JSON.stringify(city));
  } catch (error) {
    console.log('Помилка збереження міста:', error);
  }
};

export const loadSelectedCity = async () => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.CITY);
    if (!raw) return DEFAULT_CITY;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.lat === 'number' && typeof parsed.lon === 'number') {
      return {
        name: parsed.name || DEFAULT_CITY.name,
        lat: parsed.lat,
        lon: parsed.lon,
      };
    }
    return DEFAULT_CITY;
  } catch (error) {
    console.log('Помилка зчитування міста:', error);
    return DEFAULT_CITY;
  }
};

export const saveTemperatureUnit = async (unit) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.UNIT, unit);
  } catch (error) {
    console.log('Помилка збереження одиниць вимірювання:', error);
  }
};

export const loadTemperatureUnit = async () => {
  try {
    const unit = await AsyncStorage.getItem(STORAGE_KEYS.UNIT);
    return unit === 'fahrenheit' ? 'fahrenheit' : DEFAULT_UNIT;
  } catch (error) {
    console.log('Помилка зчитування одиниць вимірювання:', error);
    return DEFAULT_UNIT;
  }
};

export const resetAllSettings = async () => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.CITY,
      STORAGE_KEYS.THEME,
      STORAGE_KEYS.UNIT,
    ]);
  } catch (error) {
    console.log('Помилка скидання налаштувань:', error);
  }
};