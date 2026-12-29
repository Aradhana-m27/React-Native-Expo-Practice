import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Greet({ name, accentColor = '#ffd166' }) {
  return (
    <View style={[styles.badge, { borderColor: accentColor }]}>
      <Text style={styles.kicker}>CUSTOM COMPONENT</Text>
      <Text style={[styles.greeting, { color: accentColor }]}>
        Hello, {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#2a114f',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 2,
    gap: 4,
  },
  kicker: {
    color: '#f5efff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '900',
  },
});