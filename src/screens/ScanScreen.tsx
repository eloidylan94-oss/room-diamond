import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const projects = [
  { name: 'Salon', status: '3 variations', color: '#D9B56D' },
  { name: 'Chambre', status: '2 variations', color: '#8AB4FF' },
  { name: 'Cuisine', status: '1 version', color: '#7CC7A5' },
  { name: 'Bureau', status: '5 variations', color: '#C9A7F5' },
];

export function ProjectsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Mes projets</Text>
        <Text style={styles.subtitle}>Gérez vos idées, variations et saves.</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Transformations</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>04</Text>
            <Text style={styles.statLabel}>Versions</Text>
          </View>
        </View>

        {projects.map((item) => (
          <TouchableOpacity key={item.name} style={styles.projectItem}>
            <View style={[styles.iconBox, { backgroundColor: item.color }]}>
              <Ionicons name="image-outline" size={24} color="#101010" />
            </View>
            <View style={styles.infoWrap}>
              <Text style={styles.projectName}>{item.name}</Text>
              <Text style={styles.projectStatus}>{item.status}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#B9B9B9" />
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
    fontSize: 15,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#171717',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  statValue: {
    color: '#D9B56D',
    fontSize: 26,
    fontWeight: '700',
  },
  statLabel: {
    color: '#C5C5C5',
    marginTop: 6,
  },
  projectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171717',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 12,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  infoWrap: {
    flex: 1,
  },
  projectName: {
    fontSize: 18,
    color: '#F5F2E8',
    fontWeight: '700',
  },
  projectStatus: {
    color: '#B4B4B4',
    marginTop: 4,
  },
});
