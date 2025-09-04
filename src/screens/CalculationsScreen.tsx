import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { useStore } from '../store/useStore';
import { Calculation } from '../types';
import { AppleCard } from '../components/ui/AppleCard';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/format';

interface CalculationsScreenProps {
  navigation: any;
}

export default function CalculationsScreen({ navigation }: CalculationsScreenProps) {
  const { calculations, deleteCalculation } = useStore();
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleDelete = (calculation: Calculation) => {
    Alert.alert(
      'Excluir Cálculo',
      `Tem certeza que deseja excluir o cálculo de "${calculation.productName}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => deleteCalculation(calculation.id),
        },
      ]
    );
  };

  const handleViewDetails = (calculation: Calculation) => {
    Alert.alert(
      'Detalhes do Cálculo',
      `Produto: ${calculation.productName}\n\n` +
      `Custo Base: ${formatCurrency(calculation.baseCost)}\n` +
      `Custos Adicionais:\n${calculation.additionalCosts.map(cost => `  • ${cost.name}: ${formatCurrency(cost.value)}`).join('\n')}\n` +
      `Total de Custos: ${formatCurrency(calculation.totalCost)}\n\n` +
      `Margem: ${calculation.marginType === 'percentage' ? `${calculation.marginValue}%` : formatCurrency(calculation.marginValue)}\n` +
      `Lucro: ${formatCurrency(calculation.profit)}\n\n` +
      `Preço antes do imposto: ${formatCurrency(calculation.priceBeforeTax)}\n` +
      `Imposto (${calculation.taxPercent}%): ${formatCurrency(calculation.tax)}\n\n` +
      `Preço Final: ${formatCurrency(calculation.finalPrice)}`,
      [{ text: 'OK' }]
    );
  };

  const renderCalculationCard = ({ item: calculation, index }: { item: Calculation; index: number }) => {
    const calculationDate = new Date(calculation.createdAt).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <Animated.View
        style={[
          styles.calculationCardContainer,
          { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [20, 0],
          })}] }
        ]}
      >
        <AppleCard style={styles.calculationCard}>
          <TouchableOpacity
            style={styles.cardContent}
            onPress={() => handleViewDetails(calculation)}
            activeOpacity={0.7}
          >
            <View style={styles.calculationHeader}>
              <View style={styles.calculationInfo}>
                <Text style={styles.productName}>{calculation.productName}</Text>
                <Text style={styles.calculationDate}>{calculationDate}</Text>
              </View>
              
              <View style={styles.calculationActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleViewDetails(calculation)}
                >
                  <Ionicons name="eye" size={20} color="#007AFF" />
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleDelete(calculation)}
                >
                  <Ionicons name="trash" size={20} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.calculationDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Custo Base:</Text>
                <Text style={styles.detailValue}>{formatCurrency(calculation.baseCost)}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Lucro:</Text>
                <Text style={styles.detailValue}>
                  {formatCurrency(calculation.profit)}
                  {calculation.marginType === 'percentage' && ` (${calculation.marginValue}%)`}
                </Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Imposto:</Text>
                <Text style={styles.detailValue}>{formatCurrency(calculation.tax)}</Text>
              </View>
              
              <View style={[styles.detailRow, styles.finalRow]}>
                <Text style={styles.finalLabel}>Preço Final:</Text>
                <Text style={styles.finalValue}>{formatCurrency(calculation.finalPrice)}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </AppleCard>
      </Animated.View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="calculator-outline" size={64} color="#8E8E93" />
      <Text style={styles.emptyStateTitle}>Nenhum cálculo encontrado</Text>
      <Text style={styles.emptyStateSubtitle}>
        Os cálculos aparecerão aqui quando você usar a calculadora
      </Text>
    </View>
  );

  const sortedCalculations = [...calculations].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Histórico de Cálculos</Text>
        <Text style={styles.headerSubtitle}>
          {calculations.length} {calculations.length === 1 ? 'cálculo' : 'cálculos'}
        </Text>
      </View>

      <FlatList
        data={sortedCalculations}
        renderItem={renderCalculationCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
  },
  listContainer: {
    padding: 16,
  },
  calculationCardContainer: {
    marginBottom: 8,
  },
  calculationCard: {
    padding: 0,
    overflow: 'hidden',
  },
  cardContent: {
    padding: 16,
  },
  calculationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  calculationInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  calculationDate: {
    fontSize: 14,
    color: '#8E8E93',
  },
  calculationActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
  },
  calculationDetails: {
    borderTopWidth: 0.5,
    borderTopColor: '#E5E5EA',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  detailLabel: {
    fontSize: 14,
    color: '#8E8E93',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1D1D1F',
  },
  finalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  finalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
  },
  finalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007AFF',
  },
  separator: {
    height: 8,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1D1D1F',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});