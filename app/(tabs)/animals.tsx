import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, Search, Filter, Users, Calendar, MapPin } from 'lucide-react-native';

interface Animal {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: string;
  sex: 'Mâle' | 'Femelle';
  status: 'Sain' | 'Malade' | 'Gestation';
  location: string;
  birthDate: string;
}

export default function AnimalsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [animals, setAnimals] = useState<Animal[]>([
    {
      id: '1',
      name: 'Bella',
      species: 'Bovin',
      breed: 'Holstein',
      age: '3 ans',
      sex: 'Femelle',
      status: 'Gestation',
      location: 'Pâturage A',
      birthDate: '2021-03-15'
    },
    {
      id: '2',
      name: 'Rex',
      species: 'Bovin',
      breed: 'Charolais',
      age: '5 ans',
      sex: 'Mâle',
      status: 'Sain',
      location: 'Étable 1',
      birthDate: '2019-07-22'
    },
    {
      id: '3',
      name: 'Luna',
      species: 'Ovin',
      breed: 'Mérinos',
      age: '2 ans',
      sex: 'Femelle',
      status: 'Sain',
      location: 'Bergerie',
      birthDate: '2022-04-10'
    }
  ]);

  const [newAnimal, setNewAnimal] = useState({
    name: '',
    species: 'Bovin',
    breed: '',
    sex: 'Femelle' as 'Mâle' | 'Femelle',
    location: '',
    birthDate: ''
  });

  const filteredAnimals = animals.filter(animal =>
    animal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    animal.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
    animal.breed.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addAnimal = () => {
    if (newAnimal.name && newAnimal.breed && newAnimal.location) {
      const animal: Animal = {
        id: Date.now().toString(),
        ...newAnimal,
        age: '0 ans',
        status: 'Sain',
      };
      setAnimals([...animals, animal]);
      setNewAnimal({
        name: '',
        species: 'Bovin',
        breed: '',
        sex: 'Femelle',
        location: '',
        birthDate: ''
      });
      setShowAddModal(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Sain': return '#22c55e';
      case 'Malade': return '#ef4444';
      case 'Gestation': return '#f97316';
      default: return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#22c55e', '#16a34a']}
        style={styles.header}
      >
        <Text style={styles.title}>Gestion du Cheptel</Text>
        <Text style={styles.subtitle}>{animals.length} animaux enregistrés</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Search color="#6b7280" size={20} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher un animal..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Filter color="#22c55e" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Users color="#22c55e" size={20} />
            <Text style={styles.statText}>Total: {animals.length}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statText}>Bovins: {animals.filter(a => a.species === 'Bovin').length}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statText}>Ovins: {animals.filter(a => a.species === 'Ovin').length}</Text>
          </View>
        </View>

        <ScrollView style={styles.animalsList}>
          {filteredAnimals.map((animal) => (
            <TouchableOpacity key={animal.id} style={styles.animalCard}>
              <View style={styles.animalHeader}>
                <Text style={styles.animalName}>{animal.name}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(animal.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(animal.status) }]}>
                    {animal.status}
                  </Text>
                </View>
              </View>
              
              <View style={styles.animalDetails}>
                <Text style={styles.animalInfo}>{animal.species} • {animal.breed} • {animal.age}</Text>
                <View style={styles.animalMeta}>
                  <View style={styles.metaItem}>
                    <MapPin color="#6b7280" size={14} />
                    <Text style={styles.metaText}>{animal.location}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Calendar color="#6b7280" size={14} />
                    <Text style={styles.metaText}>{animal.birthDate}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Plus color="#ffffff" size={24} />
        </TouchableOpacity>
      </View>

      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Ajouter un animal</Text>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelButton}>Annuler</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Nom de l'animal</Text>
              <TextInput
                style={styles.input}
                value={newAnimal.name}
                onChangeText={(text) => setNewAnimal({...newAnimal, name: text})}
                placeholder="Ex: Bella"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Race</Text>
              <TextInput
                style={styles.input}
                value={newAnimal.breed}
                onChangeText={(text) => setNewAnimal({...newAnimal, breed: text})}
                placeholder="Ex: Holstein"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Localisation</Text>
              <TextInput
                style={styles.input}
                value={newAnimal.location}
                onChangeText={(text) => setNewAnimal({...newAnimal, location: text})}
                placeholder="Ex: Pâturage A"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Date de naissance</Text>
              <TextInput
                style={styles.input}
                value={newAnimal.birthDate}
                onChangeText={(text) => setNewAnimal({...newAnimal, birthDate: text})}
                placeholder="YYYY-MM-DD"
              />
            </View>

            <TouchableOpacity style={styles.addAnimalButton} onPress={addAnimal}>
              <Text style={styles.addAnimalButtonText}>Ajouter l'animal</Text>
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
    color: '#dcfce7',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  searchSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  filterButton: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  animalsList: {
    flex: 1,
  },
  animalCard: {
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
  animalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  animalName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  animalDetails: {
    gap: 8,
  },
  animalInfo: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  animalMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#22c55e',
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
  addAnimalButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  addAnimalButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
