 import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PlatformBanner() {
  return (
    <View style={[styles.card, { borderColor: '#ff5e3a' }]}>
      <Text style={styles.kicker}>ANDROID FILE (.android.js)</Text>
      <Text style={styles.body}>
        Material-style elevation &amp; coral border active on Android.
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
    elevation: 6,
    gap: 6,
  },
  kicker: { color: '#ff5e3a', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  body: { color: '#f5efff', fontSize: 14, lineHeight: 20 },
});