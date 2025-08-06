import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DollarSign, TrendingUp, TrendingDown, Plus, Calendar, PieChart } from 'lucide-react-native';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
  animalId?: string;
}

export default function FinanceScreen() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'expense',
      category: 'Alimentation',
      description: 'Foin de prairie - 500kg',
      amount: 250,
      date: '2024-01-10'
    },
    {
      id: '2',
      type: 'income',
      category: 'Vente',
      description: 'Vente veau - Rex Jr.',
      amount: 800,
      date: '2024-01-08'
    },
    {
      id: '3',
      type: 'expense',
      category: 'Vétérinaire',
      description: 'Vaccination annuelle',
      amount: 120,
      date: '2024-01-05'
    },
    {
      id: '4',
      type: 'expense',
      category: 'Équipement',
      description: 'Réparation abreuvoir',
      amount: 85,
      date: '2024-01-03'
    }
  ]);

  const [newTransaction, setNewTransaction] = useState({
    type: 'expense' as 'income' | 'expense',
    category: '',
    description: '',
    amount: ''
  });

  const addTransaction = () => {
    if (newTransaction.category && newTransaction.description && newTransaction.amount) {
      const transaction: Transaction = {
        id: Date.now().toString(),
        ...newTransaction,
        amount: parseFloat(newTransaction.amount),
        date: new Date().toISOString().split('T')[0]
      };
      setTransactions([transaction, ...transactions]);
      setNewTransaction({
        type: 'expense',
        category: '',
        description: '',
        amount: ''
      });
      setShowAddModal(false);
    }
  };

  // Calculs financiers
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalIncome - totalExpenses;

  // Répartition des dépenses par catégorie
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const categories = [
    'Alimentation',
    'Vétérinaire',
    'Équipement',
    'Achat animaux',
    'Vente',
    'Reproduction',
    'Autres'
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#059669', '#047857']}
        style={styles.header}
      >
        <Text style={styles.title}>Gestion Financière</Text>
        <Text style={styles.subtitle}>Suivi des revenus et dépenses</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Résumé financier</Text>
          
          <View style={styles.summaryGrid}>
            <View style={styles.summaryCard}>
              <TrendingUp color="#22c55e" size={24} />
              <Text style={styles.summaryValue}>€{totalIncome.toFixed(2)}</Text>
              <Text style={styles.summaryLabel}>Revenus</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <TrendingDown color="#ef4444" size={24} />
              <Text style={styles.summaryValue}>€{totalExpenses.toFixed(2)}</Text>
              <Text style={styles.summaryLabel}>Dépenses</Text>
            </View>
            
            <View style={[styles.summaryCard, styles.profitCard]}>
              <DollarSign color={netProfit >= 0 ? "#22c55e" : "#ef4444"} size={24} />
              <Text style={[
                styles.summaryValue,
                { color: netProfit >= 0 ? "#22c55e" : "#ef4444" }
              ]}>
                €{netProfit.toFixed(2)}
              </Text>
              <Text style={styles.summaryLabel}>Bénéfice net</Text>
            </View>
          </View>
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Dépenses par catégorie</Text>
          
          <View style={styles.categoryList}>
            {Object.entries(expensesByCategory).map(([category, amount]) => {
              const percentage = (amount / totalExpenses) * 100;
              return (
                <View key={category} style={styles.categoryItem}>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{category}</Text>
                    <Text style={styles.categoryAmount}>€{amount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill,
                        { width: `${percentage}%` }
                      ]}
                    />
                  </View>
                  <Text style={styles.categoryPercentage}>{percentage.toFixed(1)}%</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.transactionsSection}>
          <Text style={styles.sectionTitle}>Transactions récentes</Text>
          
          {transactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionHeader}>
                <View style={[
                  styles.transactionIcon,
                  { backgroundColor: transaction.type === 'income' ? '#dcfce7' : '#fee2e2' }
                ]}>
                  {transaction.type === 'income' ? (
                    <TrendingUp color="#22c55e" size={20} />
                  ) : (
                    <TrendingDown color="#ef4444" size={20} />
                  )}
                </View>
                
                <View style={styles.transactionContent}>
                  <Text style={styles.transactionDescription}>{transaction.description}</Text>
                  <Text style={styles.transactionCategory}>{transaction.category}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
                
                <Text style={[
                  styles.transactionAmount,
                  { color: transaction.type === 'income' ? '#22c55e' : '#ef4444' }
                ]}>
                  {transaction.type === 'income' ? '+' : '-'}€{transaction.amount.toFixed(2)}
                </Text>
              </View>
            </View>
          ))}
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
            <Text style={styles.modalTitle}>Ajouter une transaction</Text>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelButton}>Annuler</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  newTransaction.type === 'income' && styles.typeButtonActive
                ]}
                onPress={() => setNewTransaction({...newTransaction, type: 'income'})}
              >
                <Text style={[
                  styles.typeButtonText,
                  newTransaction.type === 'income' && styles.typeButtonTextActive
                ]}>
                  Revenu
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  newTransaction.type === 'expense' && styles.typeButtonActive
                ]}
                onPress={() => setNewTransaction({...newTransaction, type: 'expense'})}
              >
                <Text style={[
                  styles.typeButtonText,
                  newTransaction.type === 'expense' && styles.typeButtonTextActive
                ]}>
                  Dépense
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Catégorie</Text>
              <View style={styles.categoryGrid}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryButton,
                      newTransaction.category === category && styles.categoryButtonActive
                    ]}
                    onPress={() => setNewTransaction({...newTransaction, category})}
                  >
                    <Text style={[
                      styles.categoryButtonText,
                      newTransaction.category === category && styles.categoryButtonTextActive
                    ]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Description</Text>
              <TextInput
                style={styles.input}
                value={newTransaction.description}
                onChangeText={(text) => setNewTransaction({...newTransaction, description: text})}
                placeholder="Description de la transaction"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Montant (€)</Text>
              <TextInput
                style={styles.input}
                value={newTransaction.amount}
                onChangeText={(text) => setNewTransaction({...newTransaction, amount: text})}
                placeholder="0.00"
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity style={styles.addTransactionButton} onPress={addTransaction}>
              <Text style={styles.addTransactionButtonText}>Ajouter la transaction</Text>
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
    color: '#d1fae5',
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
  summarySection: {
    marginBottom: 32,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryCard: {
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
  profitCard: {
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryList: {
    gap: 12,
  },
  categoryItem: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ef4444',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
    borderRadius: 3,
  },
  categoryPercentage: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'right',
  },
  transactionsSection: {
    marginBottom: 32,
  },
  transactionCard: {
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
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  transactionContent: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  transactionCategory: {
    fontSize: 14,
    color: '#6b7280',
    marginVertical: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#9ca3af',
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: '700',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#059669',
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
  typeSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  typeButtonTextActive: {
    color: '#ffffff',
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
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
  },
  categoryButtonActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: '#ffffff',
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
  addTransactionButton: {
    backgroundColor: '#059669',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  addTransactionButtonText: {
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
