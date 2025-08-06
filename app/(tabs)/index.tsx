import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, TrendingUp, AlertTriangle, Calendar, Droplets, Wheat } from 'lucide-react-native';

export default function HomeScreen() {
  const stats = [
    { icon: Users, label: 'Total Animaux', value: '127', color: '#22c55e' },
    { icon: TrendingUp, label: 'Naissances ce mois', value: '8', color: '#f97316' },
    { icon: AlertTriangle, label: 'Alertes actives', value: '3', color: '#ef4444' },
    { icon: Calendar, label: 'Interventions prévues', value: '5', color: '#3b82f6' },
  ];

  const quickActions = [
    { icon: Users, label: 'Ajouter Animal', color: '#22c55e' },
    { icon: Calendar, label: 'Planifier Intervention', color: '#f97316' },
    { icon: Droplets, label: 'Calculer Besoins Eau', color: '#06b6d4' },
    { icon: Wheat, label: 'Plan Alimentation', color: '#84cc16' },
  ];

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#22c55e', '#16a34a']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.title}>EasyBreading</Text>
          <Text style={styles.subtitle}>Gestion d'élevage intelligente</Text>
          <Text style={styles.description}>
            Suivez votre cheptel, optimisez vos plans d'élevage
          </Text>
        </View>
      </LinearGradient>
      
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Tableau de bord</Text>
        
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <stat.icon color={stat.color} size={24} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Actions rapides</Text>
        
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
                <action.icon color={action.color} size={24} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.alertsSection}>
          <Text style={styles.sectionTitle}>Alertes récentes</Text>
          
          <View style={styles.alertCard}>
            <AlertTriangle color="#f97316" size={20} />
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Vaccination à prévoir</Text>
              <Text style={styles.alertText}>3 bovins à vacciner cette semaine</Text>
            </View>
          </View>
          
          <View style={styles.alertCard}>
            <Calendar color="#3b82f6" size={20} />
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Naissance imminente</Text>
              <Text style={styles.alertText}>Vache n°45 - Terme prévu dans 2 jours</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by Websparks AI</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#dcfce7',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#bbf7d0',
    textAlign: 'center',
    maxWidth: 280,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 16,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  actionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    color: '#374151',
    textAlign: 'center',
    fontWeight: '600',
  },
  alertsSection: {
    marginBottom: 32,
  },
  alertCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  alertContent: {
    flex: 1,
    marginLeft: 12,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  alertText: {
    fontSize: 12,
    color: '#6b7280',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
});
