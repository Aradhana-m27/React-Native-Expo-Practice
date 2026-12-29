import React from 'react';
import { ScrollView, View, Text, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PlatformBanner from '../components/PlatformBanner';

const platformAccent = Platform.select({
  ios: '#ffd166',
  android: '#ff5e3a',
  web: '#ff2e93',
  default: '#ffd166',
});

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.bannerHeader, { borderColor: platformAccent }]}>
          <Text style={styles.pill}>LVL 44 · PLATFORM CODE</Text>
          <Text style={styles.title}>Platform.OS: {Platform.OS}</Text>
          <Text style={styles.subtitle}>
            Version: {String(Platform.Version)} · Inline branching via
            Platform.select().
          </Text>
        </View>

        <PlatformBanner />

        <View style={styles.note}>
          <Text style={styles.noteTitle}>Lesson 44 Takeaway</Text>
          <Text style={styles.noteText}>
            Use Platform.select() for small differences; split into .ios.js /
            .android.js / .web.js files when layouts or APIs diverge heavily.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#120826',
  },
  screen: {
    flex: 1,
    backgroundColor: '#120826',
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 64,
    gap: 16,
  },
  bannerHeader: {
    backgroundColor: '#241047',
    borderRadius: 22,
    padding: 18,
    borderWidth: 2,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: '#ff2e93',
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  title: {
    color: '#ffd166',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  subtitle: {
    color: '#f5efff',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  note: {
    backgroundColor: '#ff5e3a',
    borderRadius: 22,
    padding: 18,
  },
  noteTitle: {
    color: '#120826',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 4,
  },
  noteText: {
    color: '#120826',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
});