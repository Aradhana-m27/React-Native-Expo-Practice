import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SpiderManCard from '../components/SpiderManCard';

const SPIDER_MAN_IMG = require('../../assets/images/spiderman.png.jpeg');
const SPIDER_WOMAN_IMG = require('../../assets/images/spiderwoman.png.jpeg');

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bannerHeader}>
          <Text style={styles.pill}>LVL 45 · SPIDER-CARDS (1/6)</Text>
          <Text style={styles.title}>Spider-Verse Roster</Text>
          <Text style={styles.subtitle}>
            Part 1/6 scaffold with images, SafeAreaView, and ScrollView.
          </Text>
        </View>

        <SpiderManCard
          name="Spider-Man (Andrew Garfield)"
          power={95}
          universe="Earth-120703"
          role="WEB-SLINGER"
          accentColor="#ff2e93"
          image={SPIDER_MAN_IMG}
          summary="Agile street-level hero; ready for suit details, moves, and weaknesses."
        />

        <SpiderManCard
          name="Spider-Woman (Jessica Drew)"
          power={92}
          universe="Earth-616"
          role="VENOM-BLAST"
          accentColor="#ff5e3a"
          image={SPIDER_WOMAN_IMG}
          summary="Bio-electric strikes and flight; ready for details, moves, and weaknesses."
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#120826' },
  screen: { flex: 1, backgroundColor: '#120826' },
  content: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 64, gap: 16 },
  bannerHeader: {
    backgroundColor: '#241047',
    borderRadius: 22,
    padding: 18,
    borderWidth: 2,
    borderColor: '#ff5e3a',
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
  title: { color: '#ffd166', fontSize: 26, fontWeight: '900', letterSpacing: -0.4 },
  subtitle: { color: '#f5efff', fontSize: 13, lineHeight: 19, marginTop: 4 },
});