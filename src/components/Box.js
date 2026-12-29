import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Box({
  children,
  style,
  backgroundColor = '#ff2e93',
  textColor = '#ffffff',
}) {
  return (
    <View style={[styles.box, { backgroundColor }, style]}>
      <Text style={[styles.label, { color: textColor }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#ffd166',
  },
  label: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
});