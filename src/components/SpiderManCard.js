import React from 'react';
import { View, Text, Image, Platform, StyleSheet } from 'react-native';

export default function SpiderManCard({
  name,
  power,
  universe,
  role,
  summary,
  image,
  accentColor = '#ff2e93',
}) {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.avatar} resizeMode="cover" />

      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.power}>PWR {power}</Text>
      </View>

      <View style={styles.metaRow}>
        <View style={[styles.badge, { backgroundColor: accentColor }]}>
          <Text style={styles.badgeText}>{role}</Text>
        </View>
        <Text style={styles.universe}>{universe}</Text>
      </View>

      <Text style={styles.summary}>{summary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2a114f',
    borderRadius: 22,
    padding: 18,
    borderWidth: 2,
    borderColor: '#ffd166',
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#ff2e93',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.32,
        shadowRadius: 10,
      },
      android: {
        elevation: 6,
      },
      default: {},
    }),
  },
  avatar: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    backgroundColor: '#241047',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  name: {
    color: '#ffd166',
    fontSize: 20,
    fontWeight: '900',
    flex: 1,
  },
  power: {
    color: '#ff5e3a',
    fontSize: 15,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  universe: {
    color: '#f5efff',
    fontSize: 12,
    fontWeight: '700',
  },
  summary: {
    color: '#f5efff',
    fontSize: 13,
    lineHeight: 19,
  },
});