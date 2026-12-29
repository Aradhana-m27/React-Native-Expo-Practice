import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.card, styles.headerCard]}>
        <Text style={[styles.pill, styles.pillGold]}>LVL 21 · MULTIPLE STYLES</Text>
        <Text style={styles.title}>Style Arrays</Text>
        <Text style={styles.subtitle}>
          Combine shared styles in an array—later items win on conflicts.
        </Text>
      </View>

      <View style={styles.stack}>
        <View style={[styles.card, styles.cardPink]}>
          <Text style={styles.cardHeading}>Base + Pink Override</Text>
          <Text style={styles.body}>
            borderColor from styles.card is overridden by styles.cardPink.
          </Text>
        </View>

        <View style={[styles.card, styles.cardGold]}>
          <Text style={[styles.cardHeading, styles.goldText]}>
            Base + Gold Override
          </Text>
          <Text style={styles.body}>
            Same base padding & radius, swapped accent border and heading color.
          </Text>
        </View>
      </View>

      <View style={[styles.card, styles.note]}>
        <Text style={[styles.cardHeading, styles.noteHeading]}>
          Lesson 21 Takeaway
        </Text>
        <Text style={[styles.body, styles.noteBody]}>
          Order matters: put shared defaults first, then conditional or variant
          styles after them.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#120826',
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 28,
    paddingBottom: 64,
    gap: 18,
  },
  card: {
    backgroundColor: '#2a114f',
    borderRadius: 22,
    padding: 18,
    borderWidth: 2,
    borderColor: '#ff5e3a',
  },
  headerCard: {
    backgroundColor: '#241047',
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
  pillGold: {
    backgroundColor: '#ffd166',
    color: '#120826',
  },
  title: {
    color: '#ffd166',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  subtitle: {
    color: '#f5efff',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  stack: {
    gap: 14,
  },
  cardPink: {
    borderColor: '#ff2e93',
  },
  cardGold: {
    borderColor: '#ffd166',
  },
  cardHeading: {
    color: '#ff2e93',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 6,
  },
  goldText: {
    color: '#ffd166',
  },
  body: {
    color: '#f5efff',
    fontSize: 14,
    lineHeight: 21,
  },
  note: {
    backgroundColor: '#ff5e3a',
    borderColor: '#ff5e3a',
  },
  noteHeading: {
    color: '#120826',
    fontWeight: '900',
  },
  noteBody: {
    color: '#120826',
    fontWeight: '600',
  },
});