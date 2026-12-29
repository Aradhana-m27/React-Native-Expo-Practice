import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import Box from '../components/Box';

const WRAP_MODES = ['nowrap', 'wrap', 'wrap-reverse'];

export default function Index() {
  const [wrap, setWrap] = useState('wrap');

  return (
    <View style={styles.screen}>
      <View style={styles.bannerHeader}>
        <Text style={styles.pill}>LVL 32 · FLEX WRAP</Text>
        <Text style={styles.title}>flexWrap: {wrap}</Text>
        <Text style={styles.subtitle}>
          Overflow stays clipped inside the stage; scroll if boxes exceed height.
        </Text>
      </View>

      <View style={styles.switcher}>
        {WRAP_MODES.map((mode) => {
          const active = mode === wrap;
          return (
            <Pressable
              key={mode}
              onPress={() => setWrap(mode)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {mode}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.stageFrame}>
        <ScrollView
          contentContainerStyle={[styles.stageContent, { flexWrap: wrap }]}
          showsVerticalScrollIndicator={false}
        >
          <Box backgroundColor="#ff5e3a" textColor="#120826" style={styles.tile}>
            Box 1
          </Box>
          <Box backgroundColor="#ff2e93" textColor="#ffffff" style={styles.tile}>
            Box 2
          </Box>
          <Box backgroundColor="#ffd166" textColor="#120826" style={styles.tile}>
            Box 3
          </Box>
          <Box backgroundColor="#ff5e3a" textColor="#120826" style={styles.tile}>
            Box 4
          </Box>
          <Box backgroundColor="#ff2e93" textColor="#ffffff" style={styles.tile}>
            Box 5
          </Box>
          <Box backgroundColor="#ffd166" textColor="#120826" style={styles.tile}>
            Box 6
          </Box>
        </ScrollView>
      </View>

      <View style={styles.note}>
        <Text style={styles.noteTitle}>Why Box 5 overrode the card</Text>
        <Text style={styles.noteText}>
          In React Native, View defaults to overflow: visible, and flexWrap
          with fixed-height tiles can still exceed the stage height on shorter
          phones. Wrapping the inner tiles in ScrollView inside an
          overflow: hidden frame keeps the border intact.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#120826',
    paddingHorizontal: 18,
    paddingTop: 28,
    paddingBottom: 32,
    gap: 14,
  },
  bannerHeader: {
    backgroundColor: '#241047',
    borderRadius: 22,
    padding: 16,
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
    marginBottom: 8,
  },
  title: {
    color: '#ffd166',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  subtitle: {
    color: '#f5efff',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  switcher: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#241047',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1.5,
    borderColor: '#ff2e93',
  },
  chipActive: {
    backgroundColor: '#ffd166',
    borderColor: '#ffd166',
  },
  chipText: {
    color: '#f5efff',
    fontSize: 11,
    fontWeight: '800',
  },
  chipTextActive: {
    color: '#120826',
  },
  stageFrame: {
    flex: 1,
    backgroundColor: '#2a114f',
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#ffd166',
    overflow: 'hidden',
  },
  stageContent: {
    flexGrow: 1,
    flexDirection: 'row',
    padding: 14,
    gap: 10,
  },
  tile: {
    height: 110,
    minWidth: 130,
    flexGrow: 1,
  },
  note: {
    backgroundColor: '#ff5e3a',
    borderRadius: 22,
    padding: 16,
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