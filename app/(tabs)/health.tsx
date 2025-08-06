import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Activity, AlertTriangle, Calendar, Plus, Syringe, Thermometer, Heart } from 'lucide-react-native';

interface HealthRecord {
  id: string;
  animalId: string;
  animalName: string;
  type: 'vaccination' | 'treatment' | 'checkup' | 'illness';
  title: string;
  description: string;
  date: string;
  veterinarian?: string;
  nextAction?: string;
}

interface HealthAlert {
  id: string;
  animalName: string;
  type: 'vaccination' | 'checkup' | 'treatment';
  message: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
}

export default function HealthScreen() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([
    {
      id: '1',
      animalId: '1',
      animalName: 'Bella',
      type: 'vaccination',
      title: 'Vaccination annuelle',
      description: 'Vaccin contre la fièvre aphteuse et la rhinotrachéite',
      date: '2024-01-10',
      veterinarian: 'Dr. Martin',
      nextAction: 'Rappel dans 12 mois'
    },
    {
      id: '2',
      animalId: '2',
      animalName: 'Rex',
      type: 'treatment',
      title: 'Traitement antibiotique',
      description: 'Infection respiratoire légère',
      date: '2024-01-08',
      veterinarian: 'Dr. Dubois',
      nextAction: 'Contrôle dans 1 semaine'
    }
  ]);

  const [healthAlerts, setHealthAlerts] = useState<HealthAlert[]>([
    {
      id: '1',
      animalName: 'Luna',
      type: 'vaccination',
      message: 'Vaccination annuelle à prévoir',
      dueDate: '2024-01-20',
      priority: 'high'
    },
    {
      id: '2',
      animalName: 'Bella',
      type: 'checkup',
      message: 'Contrôle de gestation',
      dueDate: '2024-01-18',
      priority: 'medium'
    }
  ]);

  const [newRecord, setNewRecord] = useState({
    animalName: '',
    type: 'checkup' as 'vaccination' | 'treatment' | 'checkup' | 'illness',
    title: '',
    description: '',
    veterinarian: ''
  });

  const addHealthRecord = () => {
    if (newRecord.animalName && newRecord.title && newRecord.description) {
      const record: HealthRecord = {
        id: Date.now().toString(),
        animalId: Date.now().toString(),
        ...newRecord,
        date: new Date().toISOString().split('T')[0]
      };
      setHealthRecords([record, ...healthRecords]);
      setNewRecord({
        animalName: '',
        type: 'checkup',
        title: '',
        description: '',
        veterinarian: ''
      });
      setShowAddModal(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'vaccination': return Syringe;
      case 'treatment': return Thermometer;
      case 'checkup': return Heart;
      case 'illness': return AlertTriangle;
      default: return Activity;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'vaccination': return '#3b82f6';
      case 'treatment': return '#ef4444';
      case 'checkup': return '#22c55e';
      case 'illness': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#3b82f6', '#2563eb']}
        style={styles.header}
      >
        <Text style={styles.title}>Suivi Sanitaire</Text>
        <Text style={styles.subtitle}>Santé et bien-être du cheptel</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.alertsSection}>
          <Text style={styles.sectionTitle}>Alertes sanitaires</Text>
          
          {healthAlerts.map((alert) => (
            <View key={alert.id} style={styles.alertCard}>
              <View style={styles.alertHeader}>
                <AlertTriangle color={getPriorityColor(alert.priority)} size={20} />
                <View style={styles.alertContent}>
                  <Text style={styles.alertAnimal}>{alert.animalName}</Text>
                  <Text style={styles.alertMessage}>{alert.message}</Text>
                  <Text style={styles.alertDate}>Échéance: {alert.dueDate}</Text>
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(alert.priority) + '20' }]}>
                  <Text style={[styles.priorityText, { color: getPriorityColor(alert.priority) }]}>
                    {alert.priority === 'high' ? 'Urgent' : alert.priority === 'medium' ? 'Moyen' : 'Faible'}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Statistiques sanitaires</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Syringe color="#3b82f6" size={24} />
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Vaccinations ce mois</Text>
            </View>
            
            <View style={styles.statCard}>
              <Thermometer color="#ef4444" size={24} />
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Traitements en cours</Text>
            </View>
            
            <View style={styles.statCard}>
              <Heart color="#22c55e" size={24} />
              <Text style={styles.statValue}>95%</Text>
              <Text style={styles.statLabel}>Animaux en bonne santé</Text>
            </View>
          </View>
        </View>

        <View style={styles.recordsSection}>
          <Text style={styles.sectionTitle}>Historique médical</Text>
          
          {healthRecords.map((record) => {
            const IconComponent = getTypeIcon(record.type);
            const color = getTypeColor(record.type);
            
            return (
              <View key={record.id} style={styles.recordCard}>
                <View style={styles.recordHeader}>
                  <View style={[styles.recordIcon, { backgroundColor: color + '20' }]}>
                    <IconComponent color={color} size={20} />
                  </View>
                  <View style={styles.recordContent}>
                    <Text style={styles.recordAnimal}>{record.animalName}</Text>
                    <Text style={styles.recordTitle}>{record.title}</Text>
                    <Text style={styles.recordDate}>{record.date}</Text>
                  </View>
                </View>
                
                <Text style={styles.recordDescription}>{record.description}</Text>
                
                {record.veterinarian && (
                  <Text style={styles.recordVet}>Vétérinaire: {record.veterinarian}</Text>
                )}
                
                {record.nextAction && (
                  <View style={styles.nextActionBadge}>
                    <Calendar color="#f59e0b" size={14} />
                    <Text style={styles.nextActionText}>{record.nextAction}</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by Websparks AI</Text>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddModal(true)}
      >
        <Plus color="#ffffff" size={24} />
      </TouchableOpacity>

      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Ajouter un suivi médical</Text>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelButton}>Annuler</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Animal concerné</Text>
              <TextInput
                style={styles.input}
                value={newRecord.animalName}
                onChangeText={(text) => setNewRecord({...newRecord, animalName: text})}
                placeholder="Nom de l'animal"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Titre de l'intervention</Text>
              <TextInput
                style={styles.input}
                value={newRecord.title}
                onChangeText={(text) => setNewRecord({...newRecord, title: text})}
                placeholder="Ex: Vaccination annuelle"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={newRecord.description}
                onChangeText={(text) => setNewRecord({...newRecord, description: text})}
                placeholder="Détails de l'intervention..."
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Vétérinaire (optionnel)</Text>
              <TextInput
                style={styles.input}
                value={newRecord.veterinarian}
                onChangeText={(text) => setNewRecord({...newRecord, veterinarian: text})}
                placeholder="Nom du vétérinaire"
              />
            </View>

            <TouchableOpacity style={styles.addRecordButton} onPress={addHealthRecord}>
              <Text style={styles.addRecordButtonText}>Ajouter le suivi</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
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
    color: '#dbeafe',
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
  alertsSection: {
    marginBottom: 32,
  },
  alertCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertContent: {
    flex: 1,
    marginLeft: 12,
  },
  alertAnimal: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  alertMessage: {
    fontSize: 14,
    color: '#6b7280',
    marginVertical: 2,
  },
  alertDate: {
    fontSize: 12,
    color: '#9ca3af',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statsSection: {
    marginBottom: 32,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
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
  recordsSection: {
    marginBottom: 32,
  },
  recordCard: {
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
  recordHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  recordIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  recordContent: {
    flex: 1,
  },
  recordAnimal: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  recordTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginVertical: 2,
  },
  recordDate: {
    fontSize: 12,
    color: '#9ca3af',
  },
  recordDescription: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  recordVet: {
    fontSize: 12,
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  nextActionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  nextActionText: {
    fontSize: 12,
    color: '#f59e0b',
    marginLeft: 4,
    fontWeight: '600',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#3b82f6',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
  },
  cancelButton: {
    fontSize: 16,
    color: '#ef4444',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    color: '#1f2937',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  addRecordButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  addRecordButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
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
