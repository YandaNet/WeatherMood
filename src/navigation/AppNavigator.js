import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '../context/ThemeContext';

import ForecastScreen from '../screens/ForecastScreen';
import CitySearchScreen from '../screens/CitySearchScreen';
import QuotesScreen from '../screens/QuotesScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Прогноз: '🌤️',
  Міста: '🏙️',
  Цитати: '💬',
  Налаштування: '⚙️',
};

export default function AppNavigator() {
  const { isDark, colors } = useTheme();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.subText,
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 18, opacity: focused ? 1 : 0.65 }}>
              {TAB_ICONS[route.name] || '•'}
            </Text>
          ),
        })}
      >
        <Tab.Screen
          name="Прогноз"
          component={ForecastScreen}
          options={{ title: 'Прогноз погоди' }}
        />
        <Tab.Screen
          name="Міста"
          component={CitySearchScreen}
          options={{ title: 'Пошук міста' }}
        />
        <Tab.Screen
          name="Цитати"
          component={QuotesScreen}
          options={{ title: 'Погода в словах' }}
        />
        <Tab.Screen
          name="Налаштування"
          component={SettingsScreen}
          options={{ title: 'Налаштування' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}