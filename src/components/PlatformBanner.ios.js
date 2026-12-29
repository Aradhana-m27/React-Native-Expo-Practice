import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PlatformBanner() {
  return (
    <View style={[styles.card, { borderColor: '#ffd166' }]}>
      <Text style={styles.kicker}>iOS FILE (.ios.js)</Text>
      <Text style={styles.body}>
        iOS shadow styling &amp; gold border active on iPhone/iPad.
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
    shadowColor: '#ffd166',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    gap: 6,
  },
  kicker: { color: '#ffd166', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  body: { color: '#f5efff', fontSize: 14, lineHeight: 20 },
});