import React from 'react';
import { ScrollView, View, Text, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SpiderManCard from '../components/SpiderManCard';

const spiderVerseRoster = [
  {
    id: 'spider-man',
    name: 'Spider-Man',
    power: 95,
    universe: 'Earth-120703',
    role: 'WEB-SLINGER',
    accentColor: '#ff2e93',
    image: require('../../assets/images/spiderman.png.jpeg'),
    summary: 'Agile street-level hero with web-shooters and spider-sense.',
    moves: ['Web-Shoot', 'Spider-Sense', 'Acrobatic Kick', 'Wall-Crawl'],
    weaknesses: ['Sound Waves', 'Ethyl Chloride'],
    alias: 'Peter Parker',
    baseOfOperations: 'Queens & Manhattan, NYC',
    bio: 'Quick-witted photographer who builds his own mechanical web-shooters and protects New York with speed, agility, and humor.',
  },
  {
    id: 'spider-woman',
    name: 'Spider-Woman',
    power: 92,
    universe: 'Earth-616',
    role: 'VENOM-BLAST',
    accentColor: '#ff5e3a',
    image: require('../../assets/images/spiderwoman.png.jpeg'),
    summary: 'Bio-electric strikes, flight, and pheromone control.',
    moves: ['Venom Blast', 'Bio-Electric Shield', 'Glide', 'Pheromone Control'],
    weaknesses: ['Overcharge', 'Heavy Armor'],
    alias: 'MJ',
    baseOfOperations: 'San Francisco / Global Ops',
    bio: 'Espionage specialist with bio-electric venom blasts, gliding membranes, and covert combat training.',
  },
];

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bannerHeader}>
          <Text style={styles.title}>Spider-Verse Roster</Text>
          <Text style={styles.subtitle}>
            Data-driven list using an array and .map() with keys—ready for FlatList.
          </Text>
        </View>

        {spiderVerseRoster.map((hero) => (
          <SpiderManCard key={hero.id} {...hero} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#120826',
    paddingTop: Platform.OS === 'android' ? 12 : 0,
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
    borderColor: '#ff5e3a',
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
});