import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { Product } from '../types';
import { AppleCard } from '../components/ui/AppleCard';
import { AppleButton } from '../components/ui/AppleButton';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/format';

interface ProductsScreenProps {
  navigation: any;
}

export default function ProductsScreen({ navigation }: ProductsScreenProps) {
  const { products, deleteProduct, loadProducts } = useStore();
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  // Recarregar produtos quando a tela receber foco
  useFocusEffect(
    React.useCallback(() => {
      loadProducts();
    }, [loadProducts])
  );

  const calculateFinalPrice = (product: Product) => {
    const totalAdditionalCosts = product.additionalCosts.reduce((sum, cost) => sum + cost.value, 0);
    const totalCost = product.baseCost + totalAdditionalCosts;
    
    let profit = 0;
    if (product.marginType === 'percentage') {
      profit = totalCost * (product.marginValue / 100);
    } else {
      profit = product.marginValue;
    }
    
    const priceBeforeTax = totalCost + profit;
    const tax = priceBeforeTax * (product.taxPercent / 100);
    return priceBeforeTax + tax;
  };

  const handleEdit = (product: Product) => {
    console.log('Tentando editar produto:', product.id, product.name);
    navigation.navigate('ProductForm', { product });
  };

  const handleDelete = (product: Product) => {
    console.log('Tentando excluir produto:', product.id, product.name);
    Alert.alert(
      'Excluir Produto',
      `Tem certeza que deseja excluir "${product.name}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('Iniciando exclusão do produto:', product.id);
              await deleteProduct(product.id);
              console.log('Produto excluído com sucesso:', product.id);
              Alert.alert('Sucesso', 'Produto excluído com sucesso!');
            } catch (error) {
              console.error('Erro ao excluir produto:', error);
              Alert.alert('Erro', 'Não foi possível excluir o produto. Tente novamente.');
            }
          },
        },
      ]
    );
  };



  const renderProductCard = ({ item: product, index }: { item: Product; index: number }) => {
    const finalPrice = calculateFinalPrice(product);
    const additionalCostsCount = product.additionalCosts.filter(cost => cost.value > 0 && cost.name.trim() !== '').length;
    const createdDate = new Date(product.createdAt).toLocaleDateString('pt-BR');

    return (
      <Animated.View
        style={[
          styles.productCardContainer,
          { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [20, 0],
          })}] }
        ]}
      >
        <AppleCard style={styles.productCard}>
          <View style={styles.productHeader}>
            <View style={styles.productImageContainer}>
              {product.imageUri ? (
                <Image source={{ uri: product.imageUri }} style={styles.productImage} />
              ) : (
                <View style={styles.productImage}>
                  <Ionicons 
                    name="cube-outline" 
                    size={24} 
                    color="#007AFF" 
                  />
                </View>
              )}
            </View>
            
            <View style={styles.productInfo}>
              <Text style={styles.productName}>
                {product.name}
              </Text>
              <Text style={styles.productPrice}>
                {formatCurrency(finalPrice)}
              </Text>
            </View>

            <View style={styles.productActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleEdit(product)}
              >
                <Ionicons name="pencil" size={20} color="#007AFF" />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleDelete(product)}
              >
                <Ionicons name="trash" size={20} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.productDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Custo Base:</Text>
              <Text style={styles.detailValue}>{formatCurrency(product.baseCost)}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Custos Adicionais:</Text>
              <Text style={styles.detailValue}>
                {additionalCostsCount} {additionalCostsCount === 1 ? 'item' : 'itens'}
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Criado em:</Text>
              <Text style={styles.detailValue}>{createdDate}</Text>
            </View>
          </View>
        </AppleCard>
      </Animated.View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="cube-outline" size={64} color="#8E8E93" />
      <Text style={styles.emptyStateTitle}>Nenhum produto cadastrado</Text>
      <Text style={styles.emptyStateSubtitle}>
        Use a aba "Cadastrar" para criar seu primeiro produto
      </Text>
    </View>
  );

  const sortedProducts = [...products].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Produtos</Text>
        <View style={styles.headerButtons}>
          <AppleButton
            title="Novo"
            onPress={() => navigation.navigate('Cadastrar')}
            variant="primary"
            size="small"
            style={styles.headerButton}
          />
          <AppleButton
            title="Cálculos"
            onPress={() => navigation.navigate('Calculations')}
            variant="secondary"
            size="small"
            style={styles.headerButton}
          />
        </View>
      </View>

      <FlatList
        data={sortedProducts}
        renderItem={renderProductCard}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1D1D1F',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    paddingHorizontal: 12,
  },
  listContainer: {
    padding: 16,
  },
  productCardContainer: {
    marginBottom: 8,
  },
  productCard: {
    padding: 16,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  productImageContainer: {
    marginRight: 12,
  },
  productImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    resizeMode: 'cover',
  },

  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 4,
  },

  productPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#007AFF',
  },
  productActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
  },
  productDetails: {
    borderTopWidth: 0.5,
    borderTopColor: '#E5E5EA',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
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
    marginBottom: 24,
    paddingHorizontal: 32,
  },

});