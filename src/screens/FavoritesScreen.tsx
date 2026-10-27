import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const options = [
  { title: 'Importer depuis galerie', icon: 'images-outline' },
  { title: 'Prendre une photo', icon: 'camera-outline' },
  { title: 'Sélectionner un projet', icon: 'folder-open-outline' },
];

export function ScanScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Scanner / Importer</Text>
        <Text style={styles.subtitle}>Commencez un nouveau projet de décoration intérieure.</Text>

        <TouchableOpacity style={styles.mainUploadCard}>
          <Ionicons name="scan-circle-outline" size={52} color="#D9B56D" />
          <Text style={styles.uploadTitle}>Importez une photo</Text>
          <Text style={styles.uploadText}>Utilisez une photo de votre salon, chambre ou cuisine pour générer une proposition de décoration.</Text>
        </TouchableOpacity>

        <View style={styles.optionsList}>
          {options.map((option) => (
            <TouchableOpacity key={option.title} style={styles.optionItem}>
              <View style={styles.optionIconWrap}>
                <Ionicons name={option.icon as any} size={22} color="#E8D4A6" />
              </View>
              <Text style={styles.optionText}>{option.title}</Text>
              <Ionicons name="chevron-forward" size={18} color="#B9B9B9" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.preferenceBox}>
          <Text style={styles.preTitle}>Préférences</Text>
          <Text style={styles.preText}>Style: Luxe minimal • Budget: 5000€ • Couleurs: Beige, noir et doré.</Text>
        </View>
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
  mainUploadCard: {
    backgroundColor: '#141414',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#2B2B2B',
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 220,
  },
  uploadTitle: {
    color: '#F4F1EA',
    marginTop: 14,
    fontSize: 23,
    fontWeight: '700',
  },
  uploadText: {
    color: '#B6B6B6',
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 20,
  },
  optionsList: {
    marginTop: 20,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171717',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 12,
  },
  optionIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#1F1F1F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionText: {
    flex: 1,
    color: '#F3EFE8',
    fontWeight: '600',
    fontSize: 15,
  },
  preferenceBox: {
    marginTop: 18,
    backgroundColor: '#171717',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    padding: 18,
  },
  preTitle: {
    color: '#D9B56D',
    fontWeight: '700',
    fontSize: 15,
    marginBottom: 8,
  },
  preText: {
    color: '#C7C7C7',
    lineHeight: 20,
  },
});
