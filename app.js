import React from 'react';
import { View, Text, Image, ImageBackground, StyleSheet } from 'react-native';

const localImage = require('../../assets/images/splash-icon.png');

export default function App() {
  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>EXPO · LESSON 10</Text>
      <Text style={styles.title}>Image & ImageBackground</Text>

      <View style={styles.row}>
        <View style={styles.card}>
          <Image source={localImage} style={styles.localImg} />
          <Text style={styles.caption}>Local require()</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={{ uri: 'https://picsum.photos/240' }}
            style={styles.remoteImg}
          />
          <Text style={styles.caption}>Network uri</Text>
        </View>
      </View>

      <ImageBackground
        source={{ uri: 'https://picsum.photos/600/300' }}
        style={styles.banner}
        imageStyle={styles.bannerImg}
      >
        <View style={styles.overlay}>
          <Text style={styles.overlayText}>Text over ImageBackground</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#faf3e0',
    paddingHorizontal: 20,
    paddingVertical: 48,
    justifyContent: 'center',
  },
  eyebrow: {
    color: '#c85a32',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 4,
  },
  title: {
    color: '#2b1b17',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 18,
  },
  card: {
    flex: 1,
    backgroundColor: '#fffdf7',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1.5,
    borderColor: '#d4a373',
    alignItems: 'center',
  },
  localImg: {
    width: 110,
    height: 110,
    borderRadius: 10,
    marginBottom: 8,
  },
  remoteImg: {
    width: 110,
    height: 110,
    borderRadius: 10,
    marginBottom: 8,
  },
  caption: {
    color: '#2b1b17',
    fontSize: 13,
    fontWeight: '600',
  },
  banner: {
    height: 150,
    justifyContent: 'flex-end',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#c85a32',
  },
  bannerImg: {
    resizeMode: 'cover',
  },
  overlay: {
    backgroundColor: 'rgba(43, 27, 23, 0.72)',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  overlayText: {
    color: '#faf3e0',
    fontSize: 15,
    fontWeight: '700',
  },
});