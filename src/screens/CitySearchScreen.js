import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { saveSelectedCity } from '../utils/storage';

const POPULAR_CITIES = [
  { name: 'Івано-Франківськ', lat: 48.9226, lon: 24.7111, country: 'Україна' },
  { name: 'Київ', lat: 50.4501, lon: 30.5234, country: 'Україна' },
  { name: 'Львів', lat: 49.8397, lon: 24.0297, country: 'Україна' },
  { name: 'Одеса', lat: 46.4825, lon: 30.7233, country: 'Україна' },
  { name: 'Варшава', lat: 52.2297, lon: 21.0122, country: 'Польща' },
];

export default function CitySearchScreen({ navigation }) {
  const { colors } = useTheme();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setMessage('Введіть назву міста українською або англійською мовою.');
      setResults([]);
      return;
    }

    setLoading(true);
    setMessage('');
    setResults([]);

    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        trimmed
      )}&count=5&language=uk`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Network error');
      }

      const data = await response.json();
      if (!data.results || data.results.length === 0) {
        const notFoundText = `Місто «${trimmed}» не знайдено. Спробуйте іншу назву.`;
        setMessage(notFoundText);
        Alert.alert('Місто не знайдено', notFoundText);
      } else {
        setResults(data.results);
      }
    } catch (error) {
      const errText = 'Помилка пошуку. Перевірте з’єднання з інтернетом.';
      setMessage(errText);
      Alert.alert('Помилка', errText);
    } finally {
      setLoading(false);
    }
  };

  const selectCityAndNavigate = async (cityObj) => {
    await saveSelectedCity({
      name: cityObj.name,
      lat: cityObj.lat,
      lon: cityObj.lon,
    });
    navigation.navigate('Прогноз');
  };

  const renderCityItem = ({ item }) => {
    const subtitle = [item.admin1, item.country].filter(Boolean).join(', ');
    return (
      <TouchableOpacity
        style={[
          styles.resultCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
        onPress={() => selectCityAndNavigate(item)}
      >
        <View>
          <Text style={[styles.cityName, { color: colors.text }]}>{item.name}</Text>
          {subtitle ? (
            <Text style={[styles.citySub, { color: colors.subText }]}>{subtitle}</Text>
          ) : null}
        </View>
        <Text style={[styles.selectHint, { color: colors.primary }]}>Обрати →</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.searchRow}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          placeholder="Наприклад: Львів або Lviv..."
          placeholderTextColor={colors.subText}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity
          style={[styles.searchButton, { backgroundColor: colors.primary }]}
          onPress={handleSearch}
        >
          <Text style={styles.searchButtonText}>Знайти</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.quickLabel, { color: colors.subText }]}>
        Швидкий вибір:
      </Text>
      <View style={styles.quickRow}>
        {POPULAR_CITIES.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={[
              styles.chip,
              { backgroundColor: colors.badgeBg, borderColor: colors.border },
            ]}
            onPress={() => selectCityAndNavigate(item)}
          >
            <Text style={[styles.chipText, { color: colors.primary }]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.loader}
        />
      ) : null}

      {message ? (
        <Text style={[styles.messageText, { color: colors.subText }]}>{message}</Text>
      ) : null}

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderCityItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
  },
  searchButton: {
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  quickLabel: {
    fontSize: 13,
    marginBottom: 8,
  },
  quickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  loader: {
    marginTop: 20,
  },
  messageText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 20,
  },
  listContent: {
    paddingTop: 6,
    paddingBottom: 24,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '700',
  },
  citySub: {
    fontSize: 13,
    marginTop: 2,
  },
  selectHint: {
    fontSize: 14,
    fontWeight: '600',
  },
});