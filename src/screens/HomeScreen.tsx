import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const stylesList = ['Scandinave', 'Luxe', 'Minimal', 'Boho'];

const recentProjects = [
  { title: 'Salon moderne', subtitle: 'Avant / Après', accent: '#D9B56D' },
  { title: 'Chambre parentale', subtitle: 'Palette douce', accent: '#A78BFA' },
  { title: 'Cuisine ouverte', subtitle: 'Matériaux naturels', accent: '#7CC7A5' },
];

export function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.eyebrow}>ROOM DIAMOND</Text>
            <Text style={styles.title}>Révélez le potentiel de votre intérieur.</Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={20} color="#F2E6C8" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.primaryCard}>
          <View style={styles.primaryCardTextWrap}>
            <Text style={styles.primaryCardLabel}>Nouveau projet</Text>
            <Text style={styles.primaryCardTitle}>Transformer votre salon en une pièce premium</Text>
            <Text style={styles.primaryCardSub}>Choisissez un style, un budget, des couleurs et laissez l’IA imaginer la meilleure version.</Text>
          </View>
          <View style={styles.primaryCardAction}>
            <Text style={styles.primaryActionText}>Lancer</Text>
            <Ionicons name="arrow-forward" size={16} color="#111111" />
          </View>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Styles populaires</Text>
          <Text style={styles.sectionLink}>Voir tout</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          {stylesList.map((style) => (
            <TouchableOpacity key={style} style={styles.chip}>
              <Text style={styles.chipText}>{style}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Projets récents</Text>
          <Text style={styles.sectionLink}>4 actifs</Text>
        </View>

        <View style={styles.projectsGrid}>
          {recentProjects.map((project, index) => (
            <TouchableOpacity key={project.title} style={styles.projectCard}>
              <View style={[styles.projectVisual, { backgroundColor: project.accent }]}>
                <View style={styles.projectOverlay} />
                <Image
                  source={{
                    uri: `https://images.unsplash.com/photo-${index === 0 ? '1505693416388-ac5ce068fe85' : index === 1 ? '1494526585095-c41746248156' : '1484154218962-a197b2f1e7a3'}?auto=format&fit=crop&w=800&q=80`}}
                  style={styles.projectImage}
                />
              </View>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Text style={styles.projectSubtitle}>{project.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}> Inspirations du moment</Text>
          <Text style={styles.sectionLink}>Nouveau</Text>
        </View>

        <View style={styles.inspirationBanner}>
          <View style={styles.bannerTextWrap}>
            <Text style={styles.bannerBadge}>Premium</Text>
            <Text style={styles.bannerTitle}>Déco haut de gamme</Text>
            <Text style={styles.bannerBody}>Boiseries claires, textures douillettes et accents dorés pour une ambiance raffinée.</Text>
          </View>
          <Ionicons name="sparkles" size={32} color="#D9B56D" />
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    backgroundColor: '#0E0E0E',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  eyebrow: {
    color: '#D9B56D',
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: '700',
  },
  title: {
    color: '#F5F1E8',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    marginTop: 6,
    width: width * 0.72,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#171717',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  primaryCard: {
    backgroundColor: '#151515',
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: '#2B2B2B',
    shadowColor: '#D9B56D',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    marginBottom: 20,
  },
  primaryCardTextWrap: {
    marginBottom: 16,
  },
  primaryCardLabel: {
    fontSize: 11,
    color: '#D9B56D',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  primaryCardTitle: {
    color: '#F4F0E8',
    fontSize: 23,
    fontWeight: '700',
    marginBottom: 8,
  },
  primaryCardSub: {
    color: '#B9B9B9',
    fontSize: 14,
    lineHeight: 20,
  },
  primaryCardAction: {
    backgroundColor: '#D9B56D',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    width: 120,
  },
  primaryActionText: {
    color: '#111111',
    fontSize: 15,
    fontWeight: '700',
    marginRight: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#F2F2F2',
    fontWeight: '700',
    fontSize: 18,
  },
  sectionLink: {
    color: '#D9B56D',
    fontWeight: '600',
    fontSize: 12,
  },
  chipsScroll: {
    marginBottom: 6,
  },
  chip: {
    backgroundColor: '#151515',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
  },
  chipText: {
    color: '#F4F1EA',
    fontWeight: '600',
  },
  projectsGrid: {
    gap: 12,
    marginBottom: 8,
  },
  projectCard: {
    backgroundColor: '#161616',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    padding: 10,
  },
  projectVisual: {
    height: 148,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 12,
  },
  projectOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  projectImage: {
    width: '100%',
    height: '100%',
  },
  projectTitle: {
    color: '#F4F1EA',
    fontWeight: '700',
    fontSize: 17,
  },
  projectSubtitle: {
    color: '#B7B7B7',
    marginTop: 4,
    fontSize: 13,
  },
  inspirationBanner: {
    marginTop: 12,
    backgroundColor: '#151515',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#2B2B2B',
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerTextWrap: {
    width: width * 0.66,
  },
  bannerBadge: {
    color: '#D9B56D',
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  bannerTitle: {
    color: '#F5F2E8',
    fontWeight: '700',
    fontSize: 20,
    marginBottom: 6,
  },
  bannerBody: {
    color: '#B3B3B3',
    fontSize: 13,
    lineHeight: 18,
  },
});
