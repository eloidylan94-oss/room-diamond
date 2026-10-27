import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const products = [
  { name: 'Canapé en lin', price: '1 250€', store: 'Maison Elio', tag: 'Top vendeur' },
  { name: 'Lampadaire doré', price: '390€', store: 'Lumière Studio', tag: 'Chic' },
  { name: 'Table de nuit', price: '520€', store: 'Atelier Urban', tag: 'Nouveau' },
];

export function ShopScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Boutique</Text>
        <Text style={styles.subtitle}>Achetez les meubles et accessoires inspirés de vos concepts.</Text>

        {products.map((product) => (
          <TouchableOpacity key={product.name} style={styles.productCard}>
            <View style={styles.productVisual}>
              <Ionicons name="bag-outline" size={30} color="#FCECCC" />
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.tag}>{product.tag}</Text>
              <Text style={styles.name}>{product.name}</Text>
              <Text style={styles.store}>{product.store}</Text>
            </View>
            <View style={styles.priceWrap}>
              <Text style={styles.price}>{product.price}</Text>
              <Ionicons name="arrow-forward" size={18} color="#D9B56D" />
            </View>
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
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#171717',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    padding: 14,
    marginBottom: 14,
    alignItems: 'center',
  },
  productVisual: {
    width: 68,
    height: 68,
    borderRadius: 18,
    backgroundColor: '#1F1F1F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  productInfo: {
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
    fontSize: 17,
  },
  store: {
    color: '#B5B5B5',
    marginTop: 4,
  },
  priceWrap: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  price: {
    color: '#F5F2E8',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 6,
  },
});
