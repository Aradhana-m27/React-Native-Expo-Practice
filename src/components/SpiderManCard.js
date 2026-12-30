import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  Platform,
  Pressable,
  Animated,
  StyleSheet,
} from 'react-native';

function getRoleDetails(role) {
  switch (role) {
    case 'WEB-SLINGER':
      return { borderColor: '#ff2e93', emoji: '🕸️' };
    case 'VENOM-BLAST':
      return { borderColor: '#ff5e3a', emoji: '⚡' };
    default:
      return { borderColor: '#ffd166', emoji: '🕷️' };
  }
}

export default function SpiderManCard({
  name,
  power,
  universe,
  role,
  summary,
  image,
  moves = [],
  weaknesses = [],
  accentColor,
  bio,
  alias,
  baseOfOperations,
}) {
  const [flipped, setFlipped] = useState(false);

  const flipAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(1)).current;

  const { borderColor, emoji } = getRoleDetails(role);
  const badgeColor = accentColor || borderColor;

  const handlePress = () => {
    const nextFlipped = !flipped;
    setFlipped(nextFlipped);

    // 1. Quick bounce on press
    Animated.sequence([
      Animated.spring(bounceAnim, {
        toValue: 0.95,
        useNativeDriver: true,
        speed: 40,
        bounciness: 6,
      }),
      Animated.spring(bounceAnim, {
        toValue: 1.03,
        useNativeDriver: true,
        speed: 22,
        bounciness: 10,
      }),
      Animated.spring(bounceAnim, {
        toValue: nextFlipped ? 1.02 : 1,
        useNativeDriver: true,
        friction: 6,
        tension: 120,
      }),
    ]).start();

    // 2. Turn / flip card
    Animated.spring(flipAnim, {
      toValue: nextFlipped ? 180 : 0,
      useNativeDriver: true,
      friction: 8,
      tension: 65,
    }).start();
  };

  const frontRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  // Slight zoom-in as the card turns to the info side
  const infoZoomScale = flipAnim.interpolate({
    inputRange: [0, 90, 180],
    outputRange: [1, 1.04, 1.03],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [89, 90],
    outputRange: [1, 0],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [89, 90],
    outputRange: [0, 1],
  });

  const cardShadow = Platform.select({
    ios: {
      shadowColor: '#ff2e93',
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
    },
    android: {
      elevation: 5,
    },
  });

  return (
    <Pressable onPress={handlePress} style={styles.pressable}>
      <Animated.View
        style={{
          transform: [{ scale: bounceAnim }],
        }}
      >
        {/* FRONT FACE */}
        <Animated.View
          pointerEvents={flipped ? 'none' : 'auto'}
          style={[
            styles.card,
            cardShadow,
            {
              opacity: frontOpacity,
              transform: [{ perspective: 1000 }, { rotateY: frontRotateY }],
            },
          ]}
        >
          <Image source={image} style={styles.avatar} resizeMode="cover" />

          <View style={styles.header}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.power}>PWR {power}</Text>
          </View>

          <View style={styles.metaRow}>
            <View
              style={[
                styles.badge,
                { borderColor: badgeColor, backgroundColor: '#1b0b36' },
              ]}
            >
              <Text style={[styles.badgeText, { color: badgeColor }]}>
                {emoji} {role}
              </Text>
            </View>
            <Text style={styles.universe}>{universe}</Text>
          </View>

          <Text style={styles.summary}>{summary}</Text>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Moves:</Text>
            <Text style={styles.sectionValue}>
              {moves.length ? moves.join(', ') : 'None listed'}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Weaknesses:</Text>
            <Text style={styles.sectionValue}>
              {weaknesses.length ? weaknesses.join(', ') : 'None listed'}
            </Text>
          </View>

          <Text style={styles.tapHint}> →</Text>
        </Animated.View>

        {/* BACK FACE (Character Info + Slight Zoom) */}
        <Animated.View
          pointerEvents={flipped ? 'auto' : 'none'}
          style={[
            styles.card,
            styles.cardBack,
            cardShadow,
            {
              borderColor: badgeColor,
              opacity: backOpacity,
              transform: [
                { perspective: 1000 },
                { rotateY: backRotateY },
                { scale: infoZoomScale },
              ],
            },
          ]}
        >
          <View style={styles.backTopRow}>
            <Text style={[styles.backKicker, { color: badgeColor }]}>
              {emoji} CHARACTER DOSSIER
            </Text>
            <Text style={styles.power}>PWR {power}</Text>
          </View>

          <Text style={styles.backName}>{name}</Text>
          <Text style={styles.universe}>{universe}</Text>

          <View style={styles.divider} />

          <View style={styles.infoBlock}>
            <Text style={styles.sectionLabel}>Identity / Alias:</Text>
            <Text style={styles.sectionValue}>
              {alias || 'Classified'}
            </Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.sectionLabel}>Base of Operations:</Text>
            <Text style={styles.sectionValue}>
              {baseOfOperations || universe}
            </Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.sectionLabel}>Background:</Text>
            <Text style={styles.sectionValue}>
              {bio || summary}
            </Text>
          </View>

          <Text style={styles.tapHint}>←</Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    margin: 4,
  },
  card: {
    backgroundColor: '#2a114f',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ffd166',
    padding: 16,
    gap: 12,
    backfaceVisibility: 'hidden',
  },
  cardBack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1b0b36',
    justifyContent: 'space-between',
  },
  backTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backKicker: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  backName: {
    color: '#ffd166',
    fontSize: 22,
    fontWeight: '900',
  },
  infoBlock: {
    gap: 4,
  },
  avatar: {
    width: '100%',
    height: 200,
    borderRadius: 12,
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
    borderWidth: 1.5,
  },
  badgeText: {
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
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 209, 102, 0.25)',
    marginVertical: 2,
  },
  section: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    gap: 6,
  },
  sectionLabel: {
    color: '#ffd166',
    fontSize: 13,
    fontWeight: '800',
  },
  sectionValue: {
    color: '#f5efff',
    fontSize: 13,
    lineHeight: 19,
    flexShrink: 1,
  },
  tapHint: {
    color: '#ffd166',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    opacity: 0.85,
    marginTop: 4,
  },
});