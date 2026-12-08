import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import quotesData from '../data/quotes.json';
import { useTheme } from '../context/ThemeContext';

const pickRandomQuote = (excludeId = null) => {
  if (!Array.isArray(quotesData) || quotesData.length === 0) {
    return { id: 0, text: 'Цитати відсутні.', author: '', icon: '🌤️' };
  }
  const pool =
    quotesData.length > 1 && excludeId !== null
      ? quotesData.filter((q) => q.id !== excludeId)
      : quotesData;
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};

export default function QuotesScreen() {
  const { colors } = useTheme();
  const [currentQuote, setCurrentQuote] = useState(() => pickRandomQuote());

  const handleNextQuote = () => {
    setCurrentQuote((prev) => pickRandomQuote(prev?.id ?? null));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.quoteCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Text style={styles.emoji}>{currentQuote.icon}</Text>
        <Text style={[styles.quoteText, { color: colors.text }]}>
          «{currentQuote.text}»
        </Text>
        <Text style={[styles.authorText, { color: colors.subText }]}>
          — {currentQuote.author}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={handleNextQuote}
      >
        <Text style={styles.buttonText}>Нова цитата</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  quoteCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  emoji: {
    fontSize: 46,
    marginBottom: 16,
  },
  quoteText: {
    fontSize: 19,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 14,
  },
  authorText: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  button: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});