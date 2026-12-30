import React, { useMemo, useState } from 'react';
import {
  SectionList,
  TextInput,
  Pressable,
  Switch,
  View,
  Text,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SpiderManCard from '../components/SpiderManCard';

const spiderVerseSections = [
  {
    title: 'Earth-120703 · Web-Slingers',
    accent: '#ff2e93',
    data: [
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
    ],
  },
  {
    title: 'Earth-616 · Bio-Electric Ops',
    accent: '#ff5e3a',
    data: [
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
    ],
  },
];

function CardSeparator() {
  return (
    <View style={styles.separatorWrap}>
      <View style={styles.separatorLine} />
      <Text style={styles.separatorLabel}>👾 WEB-LINE 👾</Text>
      <View style={styles.separatorLine} />
    </View>
  );
}

function EmptyRoster() {
  return (
    <View style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>No heroes match that filter</Text>
      <Text style={styles.emptyText}>
        Clear the search input to bring the Spider-Verse roster back.
      </Text>
    </View>
  );
}

function RosterFooter({ theme }) {
  return (
    <View
      style={[
        styles.footerCard,
        { backgroundColor: theme.surface, borderColor: '#ff2e93' },
      ]}
    >
      <Text style={[styles.footerTitle, { color: theme.heading }]}>
        End of Spider-Verse Roster
      </Text>
      <Text style={[styles.footerText, { color: theme.text }]}>🕷️</Text>
    </View>
  );
}

export default function Index() {
  const [query, setQuery] = useState('');
  const [dispatchNote, setDispatchNote] = useState('');
  const [isLightMode, setIsLightMode] = useState(false);

  const theme = isLightMode
    ? {
        bg: '#fff7ed',
        surface: '#ffffff',
        inputBg: '#fff1e6',
        text: '#1f1235',
        placeholder: 'rgba(31, 18, 53, 0.55)',
        heading: '#c2410c',
        border: '#ff2e93',
      }
    : {
        bg: '#120826',
        surface: '#241047',
        inputBg: '#1b0b36',
        text: '#f5efff',
        placeholder: 'rgba(245, 239, 255, 0.55)',
        heading: '#ffd166',
        border: '#ff5e3a',
      };

  const filteredSections = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return spiderVerseSections;

    return spiderVerseSections
      .map((section) => ({
        ...section,
        data: section.data.filter(
          (hero) =>
            hero.name.toLowerCase().includes(trimmed) ||
            hero.role.toLowerCase().includes(trimmed) ||
            hero.universe.toLowerCase().includes(trimmed)
        ),
      }))
      .filter((section) => section.data.length > 0);
  }, [query]);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.bg }]}
      edges={['top', 'left', 'right']}
    >
      <SectionList
        style={[styles.screen, { backgroundColor: theme.bg }]}
        contentContainerStyle={styles.content}
        sections={filteredSections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SpiderManCard {...item} />}
        renderSectionHeader={({ section }) => (
          <View
            style={[
              styles.sectionHeader,
              { backgroundColor: theme.inputBg, borderColor: section.accent },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: section.accent }]}>
              {section.title}
            </Text>
          </View>
        )}
        SectionSeparatorComponent={CardSeparator}
        ListEmptyComponent={EmptyRoster}
        ListHeaderComponent={
          <View
            style={[
              styles.bannerHeader,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.title, { color: theme.heading }]}>
              Spider-Verse Roster
            </Text>
            <Text style={[styles.subtitle, { color: theme.text }]}>
              Single-line search plus a multiline dispatch TextInput.
            </Text>

            <View style={styles.inputRow}>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search hero, role, or universe..."
                placeholderTextColor={theme.placeholder}
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={32}
                returnKeyType="search"
                selectionColor="#ff2e93"
                clearButtonMode="while-editing"
                style={[
                  styles.searchInput,
                  { backgroundColor: theme.inputBg, color: theme.text },
                ]}
              />
              {query.length > 0 && (
                <Pressable
                  onPress={() => setQuery('')}
                  style={styles.clearButton}
                >
                  <Text style={styles.clearButtonText}>Clear</Text>
                </Pressable>
              )}
            </View>

            <TextInput
              value={dispatchNote}
              onChangeText={setDispatchNote}
              placeholder="Mission dispatch note (multiline)..."
              placeholderTextColor={theme.placeholder}
              multiline
              selectionColor="#ffd166"
              style={[
                styles.searchInput,
                styles.multilineInput,
                { backgroundColor: theme.inputBg, color: theme.text },
              ]}
            />

            <View style={styles.switchContainer}>
              <Text style={[styles.switchText, { color: theme.text }]}>
                Light Mode
              </Text>
              <Switch
                value={isLightMode}
                onValueChange={setIsLightMode}
                trackColor={{ false: '#767577', true: 'lightblue' }}
                thumbColor="#f4f3f4"
              />
            </View>
          </View>
        }
        ListFooterComponent={<RosterFooter theme={theme} />}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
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
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#1b0b36',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#ffd166',
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#f5efff',
    fontSize: 14,
  },
  multilineInput: {
    flex: undefined,
    minHeight: 100,
    marginTop: 10,
    textAlignVertical: 'top',
    borderColor: '#ff2e93',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 12,
  },
  switchText: {
    color: '#f5efff',
    fontSize: 16,
    fontWeight: '700',
  },
  clearButton: {
    backgroundColor: '#ff2e93',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  sectionHeader: {
    backgroundColor: '#1b0b36',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    marginTop: 12,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  separatorWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 14,
  },
  separatorLine: {
    flex: 1,
    height: 1.5,
    backgroundColor: 'rgba(255, 209, 102, 0.35)',
  },
  separatorLabel: {
    color: '#ffd166',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  emptyCard: {
    backgroundColor: '#2a114f',
    borderRadius: 18,
    padding: 24,
    borderWidth: 2,
    borderColor: '#ff2e93',
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    color: '#ffd166',
    fontSize: 17,
    fontWeight: '900',
  },
  emptyText: {
    color: '#f5efff',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  footerCard: {
    backgroundColor: '#241047',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#ff2e93',
    alignItems: 'center',
    marginTop: 18,
    gap: 4,
  },
  footerTitle: {
    color: '#ffd166',
    fontSize: 14,
    fontWeight: '900',
  },
  footerText: {
    color: '#f5efff',
    fontSize: 18,
    textAlign: 'center',
  },
  bannerHeader: {
    backgroundColor: '#241047',
    borderRadius: 22,
    padding: 18,
    borderWidth: 2,
    borderColor: '#ff5e3a',
    marginBottom: 16,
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