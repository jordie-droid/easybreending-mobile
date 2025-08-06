import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar, Droplets, Wheat, Syringe, Clock, CheckCircle } from 'lucide-react-native';

interface PlanningItem {
  id: string;
  type: 'feeding' | 'watering' | 'vaccination' | 'breeding';
  title: string;
  description: string;
  date: string;
  time: string;
  status: 'pending' | 'completed';
  animals: string[];
}

export default function PlanningScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [planningItems, setPlanningItems] = useState<PlanningItem[]>([
    {
      id: '1',
      type: 'feeding',
      title: 'Distribution fourrage',
      description: 'Foin de prairie pour les bovins',
      date: '2024-01-15',
      time: '07:00',
      status: 'pending',
      animals: ['Bella', 'Rex']
    },
    {
      id: '2',
      type: 'watering',
      title: 'Vérification abreuvoirs',
      description: 'Contrôle niveau eau pâturage A',
      date: '2024-01-15',
      time: '09:00',
      status: 'completed',
      animals: ['Tous animaux pâturage A']
    },
    {
      id: '3',
      type: 'vaccination',
      title: 'Vaccination annuelle',
      description: 'Vaccin contre la fièvre aphteuse',
      date: '2024-01-16',
      time: '14:00',
      status: 'pending',
      animals: ['Bella', 'Luna']
    }
  ]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'feeding': return Wheat;
      case 'watering': return Droplets;
      case 'vaccination': return Syringe;
      case 'breeding': return Calendar;
      default: return Clock;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'feeding': return '#84cc16';
      case 'watering': return '#06b6d4';
      case 'vaccination': return '#ef4444';
      case 'breeding': return '#f97316';
      default: return '#6b7280';
    }
  };

  const toggleItemStatus = (id: string) => {
    setPlanningItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, status: item.status === 'pending' ? 'completed' : 'pending' }
          : item
      )
    );
  };

  const todayItems = planningItems.filter(item => item.date === selectedDate);
  const upcomingItems = planningItems.filter(item => item.date > selectedDate);

  // Calculs automatiques des besoins
  const waterNeeds = {
    bovins: 50, // litres par jour par bovin
    ovins: 8,   // litres par jour par ovin
    total: 58 * 3 // exemple pour 3 animaux
  };

  const feedNeeds = {
    foin: 15, // kg par jour pour bovins
    concentre: 3, // kg par jour
    total: 18 * 2 // exemple pour 2 bovins
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f97316', '#ea580c']}
        style={styles.header}
      >
        <Text style={styles.title}>Plan d'Élevage</Text>
        <Text style={styles.subtitle}>Planification automatisée</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.needsSection}>
          <Text style={styles.sectionTitle}>Besoins calculés automatiquement</Text>
          
          <View style={styles.needsGrid}>
            <View style={styles.needCard}>
              <Droplets color="#06b6d4" size={24} />
              <Text style={styles.needValue}>{waterNeeds.total}L</Text>
              <Text style={styles.needLabel}>Eau / jour</Text>
              <Text style={styles.needDetail}>
                Bovins: {waterNeeds.bovins}L • Ovins: {waterNeeds.ovins}L
              </Text>
            </View>
            
            <View style={styles.needCard}>
              <Wheat color="#84cc16" size={24} />
              <Text style={styles.needValue}>{feedNeeds.total}kg</Text>
              <Text style={styles.needLabel}>Nourriture / jour</Text>
              <Text style={styles.needDetail}>
                Foin: {feedNeeds.foin}kg • Concentré: {feedNeeds.concentre}kg
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.planningSection}>
          <Text style={styles.sectionTitle}>Planning d'aujourd'hui</Text>
          
          {todayItems.length === 0 ? (
            <View style={styles.emptyState}>
              <Calendar color="#9ca3af" size={48} />
              <Text style={styles.emptyText}>Aucune intervention prévue aujourd'hui</Text>
            </View>
          ) : (
            todayItems.map((item) => {
              const IconComponent = getTypeIcon(item.type);
              const color = getTypeColor(item.type);
              
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.planningCard,
                    item.status === 'completed' && styles.completedCard
                  ]}
                  onPress={() => toggleItemStatus(item.id)}
                >
                  <View style={styles.cardHeader}>
                    <View style={styles.cardIcon}>
                      <IconComponent color={color} size={20} />
                    </View>
                    <View style={styles.cardContent}>
                      <Text style={[
                        styles.cardTitle,
                        item.status === 'completed' && styles.completedText
                      ]}>
                        {item.title}
                      </Text>
                      <Text style={styles.cardTime}>{item.time}</Text>
                    </View>
                    <View style={styles.cardStatus}>
                      {item.status === 'completed' ? (
                        <CheckCircle color="#22c55e" size={24} />
                      ) : (
                        <View style={styles.pendingCircle} />
                      )}
                    </View>
                  </View>
                  
                  <Text style={styles.cardDescription}>{item.description}</Text>
                  <Text style={styles.cardAnimals}>
                    Animaux concernés: {item.animals.join(', ')}
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <View style={styles.upcomingSection}>
          <Text style={styles.sectionTitle}>Interventions à venir</Text>
          
          {upcomingItems.map((item) => {
            const IconComponent = getTypeIcon(item.type);
            const color = getTypeColor(item.type);
            
            return (
              <View key={item.id} style={styles.upcomingCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardIcon}>
                    <IconComponent color={color} size={20} />
                  </View>
                  <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardDate}>{item.date} à {item.time}</Text>
                  </View>
                </View>
                <Text style={styles.cardDescription}>{item.description}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by Websparks AI</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#fed7aa',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 16,
  },
  needsSection: {
    marginBottom: 32,
  },
  needsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  needCard: {
    flex: 1,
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
  needValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 8,
  },
  needLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: 4,
  },
  needDetail: {
    fontSize: 10,
    color: '#9ca3af',
    textAlign: 'center',
  },
  planningSection: {
    marginBottom: 32,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
    marginTop: 12,
  },
  planningCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  completedCard: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#6b7280',
  },
  cardTime: {
    fontSize: 14,
    color: '#f97316',
    fontWeight: '600',
  },
  cardDate: {
    fontSize: 14,
    color: '#6b7280',
  },
  cardStatus: {
    marginLeft: 12,
  },
  pendingCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d1d5db',
  },
  cardDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  cardAnimals: {
    fontSize: 12,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
  upcomingSection: {
    marginBottom: 32,
  },
  upcomingCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#f97316',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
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
