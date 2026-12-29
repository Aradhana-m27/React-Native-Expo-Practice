import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PlatformBanner() {
  return (
    <View style={[styles.card, { borderColor: '#ff2e93' }]}>
      <Text style={styles.kicker}>WEB FILE (.web.js)</Text>
      <Text style={styles.body}>
        Browser bundle active on localhost:8081 with synth-pink border.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2a114f',
    borderRadius: 22,
    padding: 18,
    borderWidth: 2,
    gap: 6,
  },
  kicker: { color: '#ff2e93', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  body: { color: '#f5efff', fontSize: 14, lineHeight: 20 },
});