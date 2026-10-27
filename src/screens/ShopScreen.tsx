import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const items = [
  { name: 'Canapé minimal', price: '890€', tag: 'Top favori', color: '#D9B56D' },
  { name: 'Lustre étoile', price: '420€', tag: 'Prix doux', color: '#AB9BFF' },
  { name: 'Table basse', price: '260€', tag: 'Nouveau', color: '#8AC9AA' },
];

export function FavoritesScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Favoris</Text>
        <Text style={styles.subtitle}>Vos pièces préférées et accessoires inspirants.</Text>

        {items.map((item) => (
          <TouchableOpacity key={item.name} style={styles.favoriteCard}>
            <View style={[styles.thumb, { backgroundColor: item.color }]}>
              <Ionicons name="home-outline" size={28} color="#101010" />
            </View>
            <View style={styles.infoWrap}>
              <Text style={styles.tag}>{item.tag}</Text>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
            <Ionicons name="heart" size={20} color="#D9B56D" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0E0E0E',
  },
  container: {
    padding: 20,
  },
  title: {
    color: '#F5F2E8',
    fontSize: 30,
    fontWeight: '700',
  },
  subtitle: {
    color: '#B7B7B7',
    marginTop: 8,
    marginBottom: 18,
  },
  favoriteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171717',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 12,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  infoWrap: {
    flex: 1,
  },
  tag: {
    color: '#D9B56D',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  name: {
    color: '#F5F2E8',
    fontWeight: '700',
    fontSize: 18,
  },
  price: {
    color: '#C6C6C6',
    marginTop: 4,
  },
});
