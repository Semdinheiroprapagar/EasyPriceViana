import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useStore } from '../store/useStore';
import { Product, AdditionalCost } from '../types';
import { AppleCard } from '../components/ui/AppleCard';
import { AppleInput } from '../components/ui/AppleInput';
import { AppleButton } from '../components/ui/AppleButton';
import { Ionicons } from '@expo/vector-icons';

interface ProductFormScreenProps {
  navigation: any;
  route: any;
}

export default function ProductFormScreen({ navigation, route }: ProductFormScreenProps) {
  const { addProduct, updateProduct, deleteProduct } = useStore();
  const { product } = route.params || {};

  const [formData, setFormData] = useState({
    name: '',
    baseCost: 0,
    marginType: 'percentage' as 'percentage' | 'fixed',
    marginValue: 0,
    taxPercent: 0,
    additionalCosts: [{ name: '', value: 0 }] as AdditionalCost[],
  });

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        baseCost: product.baseCost,
        marginType: product.marginType,
        marginValue: product.marginValue,
        taxPercent: product.taxPercent,
        additionalCosts: product.additionalCosts.length > 0 ? product.additionalCosts : [{ name: '', value: 0 }],
      });
      setImageUri(product.imageUri || null);
    }

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [product]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de permissão para acessar suas fotos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const calculatePrice = () => {
    const totalAdditionalCosts = formData.additionalCosts.reduce((sum, cost) => sum + cost.value, 0);
    const totalCost = formData.baseCost + totalAdditionalCosts;
    
    let profit = 0;
    if (formData.marginType === 'percentage') {
      profit = totalCost * (formData.marginValue / 100);
    } else {
      profit = formData.marginValue;
    }
    
    const priceBeforeTax = totalCost + profit;
    const tax = priceBeforeTax * (formData.taxPercent / 100);
    const finalPrice = priceBeforeTax + tax;
    
    return {
      totalCost,
      profit,
      priceBeforeTax,
      tax,
      finalPrice,
    };
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Erro', 'Por favor, insira o nome do produto');
      return;
    }

    if (formData.baseCost <= 0) {
      Alert.alert('Erro', 'Por favor, insira um custo base válido');
      return;
    }

    setLoading(true);

    try {
      const productData = {
        ...formData,
        additionalCosts: formData.additionalCosts.filter((cost: AdditionalCost) => cost.value > 0 && cost.name.trim() !== ''),
        isActive: true,
        imageUri: imageUri || undefined,
      };

      if (product) {
        await updateProduct({ ...product, ...productData, updatedAt: Date.now() });
        Alert.alert(
          'Sucesso',
          'Produto atualizado com sucesso!',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        await addProduct(productData);
        
        // Limpar formulário após salvar
        clearForm();
        
        Alert.alert(
          'Sucesso',
          'Produto criado com sucesso!',
          [{ 
            text: 'OK', 
            onPress: () => {
              // Navegar para a aba de produtos
              navigation.navigate('Produtos');
            }
          }]
        );
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao salvar o produto');
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setFormData({
      name: '',
      baseCost: 0,
      marginType: 'percentage',
      marginValue: 0,
      taxPercent: 0,
      additionalCosts: [{ name: '', value: 0 }],
    });
    setImageUri(null);
  };

  const handleRemoveProduct = () => {
    if (!product) return;

    Alert.alert(
      'Remover Produto',
      `Tem certeza que deseja remover "${product.name}"? Esta ação não pode ser desfeita.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteProduct(product.id);
              Alert.alert(
                'Sucesso',
                'Produto removido com sucesso!',
                [{ text: 'OK', onPress: () => navigation.goBack() }]
              );
            } catch (error) {
              Alert.alert('Erro', 'Ocorreu um erro ao remover o produto');
            }
          },
        },
      ]
    );
  };

  const addAdditionalCost = () => {
    setFormData({ 
      ...formData, 
      additionalCosts: [...formData.additionalCosts, { name: '', value: 0 }] 
    });
  };

  const removeAdditionalCost = (index: number) => {
    const newCosts = formData.additionalCosts.filter((_, i: number) => i !== index);
    setFormData({ ...formData, additionalCosts: newCosts });
  };

  const updateAdditionalCostName = (index: number, name: string) => {
    const newCosts = [...formData.additionalCosts];
    newCosts[index] = { ...newCosts[index], name };
    setFormData({ ...formData, additionalCosts: newCosts });
  };

  const updateAdditionalCostValue = (index: number, value: number) => {
    const newCosts = [...formData.additionalCosts];
    newCosts[index] = { ...newCosts[index], value };
    setFormData({ ...formData, additionalCosts: newCosts });
  };

  const calculations = calculatePrice();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        
        {/* Imagem do Produto */}
        <AppleCard style={styles.imageCard}>
          <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.productImage} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="camera-outline" size={48} color="#8E8E93" />
                <Text style={styles.imageText}>Toque para adicionar imagem</Text>
              </View>
            )}
          </TouchableOpacity>
        </AppleCard>

        {/* Informações Básicas */}
        <AppleCard>
          <Text style={styles.sectionTitle}>Informações Básicas</Text>
          
          <AppleInput
            label="Nome do Produto"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder="Digite o nome do produto"
          />

          <AppleInput
            label="Custo Base"
            value={formData.baseCost.toString()}
            onChangeText={(text) => setFormData({ ...formData, baseCost: parseFloat(text) || 0 })}
            placeholder="0,00"
            keyboardType="numeric"
          />
        </AppleCard>

        {/* Custos Adicionais */}
        <AppleCard>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Custos Adicionais</Text>
            <AppleButton
              title="Adicionar"
              onPress={addAdditionalCost}
              variant="secondary"
              size="small"
            />
          </View>
          
          {formData.additionalCosts.map((cost: AdditionalCost, index: number) => (
            <View key={index} style={styles.additionalCostRow}>
              <View style={styles.costInputs}>
                <AppleInput
                  label={`Nome do Custo ${index + 1}`}
                  value={cost.name}
                  onChangeText={(text) => updateAdditionalCostName(index, text)}
                  placeholder="Ex: Embalagem, Frete..."
                  containerStyle={{ flex: 1, marginRight: 8 }}
                />
                <AppleInput
                  label="Valor"
                  value={cost.value.toString()}
                  onChangeText={(text) => updateAdditionalCostValue(index, parseFloat(text) || 0)}
                  placeholder="0,00"
                  keyboardType="numeric"
                  containerStyle={{ flex: 0.7 }}
                />
              </View>
              {formData.additionalCosts.length > 1 && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeAdditionalCost(index)}
                >
                  <Ionicons name="trash-outline" size={20} color="#FF3B30" />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </AppleCard>

        {/* Margem de Lucro */}
        <AppleCard>
          <Text style={styles.sectionTitle}>Margem de Lucro</Text>
          
          <View style={styles.marginTypeSelector}>
            <TouchableOpacity
              style={[
                styles.marginTypeButton,
                formData.marginType === 'percentage' && styles.marginTypeButtonActive
              ]}
              onPress={() => setFormData({ ...formData, marginType: 'percentage' })}
            >
              <Text style={[
                styles.marginTypeText,
                formData.marginType === 'percentage' && styles.marginTypeTextActive
              ]}>
                Percentual
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.marginTypeButton,
                formData.marginType === 'fixed' && styles.marginTypeButtonActive
              ]}
              onPress={() => setFormData({ ...formData, marginType: 'fixed' })}
            >
              <Text style={[
                styles.marginTypeText,
                formData.marginType === 'fixed' && styles.marginTypeTextActive
              ]}>
                Valor Fixo
              </Text>
            </TouchableOpacity>
          </View>

          <AppleInput
            label={formData.marginType === 'percentage' ? 'Percentual de Lucro (%)' : 'Valor do Lucro (R$)'}
            value={formData.marginValue.toString()}
            onChangeText={(text) => setFormData({ ...formData, marginValue: parseFloat(text) || 0 })}
            placeholder={formData.marginType === 'percentage' ? '0' : '0,00'}
            keyboardType="numeric"
          />
        </AppleCard>

        {/* Imposto */}
        <AppleCard>
          <Text style={styles.sectionTitle}>Imposto</Text>
          <Text style={styles.sectionSubtitle}>O imposto é calculado sobre o valor final (custo + lucro)</Text>
          
          <AppleInput
            label="Percentual de Imposto (%)"
            value={formData.taxPercent.toString()}
            onChangeText={(text) => setFormData({ ...formData, taxPercent: parseFloat(text) || 0 })}
            placeholder="0"
            keyboardType="numeric"
          />
        </AppleCard>

        {/* Preço Final */}
        <AppleCard style={styles.finalPriceCard}>
          <Text style={styles.finalPriceLabel}>Preço Final</Text>
          <Text style={styles.finalPriceValue}>
            R$ {calculations.finalPrice.toFixed(2)}
          </Text>
        </AppleCard>

        {/* Resumo do Cálculo */}
        <AppleCard>
          <Text style={styles.sectionTitle}>Resumo do Cálculo</Text>
          
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Custo Base:</Text>
            <Text style={styles.calculationValue}>R$ {calculations.totalCost.toFixed(2)}</Text>
          </View>
          
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Lucro:</Text>
            <Text style={styles.calculationValue}>
              R$ {calculations.profit.toFixed(2)} 
              {formData.marginType === 'percentage' && ` (${formData.marginValue}%)`}
            </Text>
          </View>
          
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Preço antes do imposto:</Text>
            <Text style={styles.calculationValue}>R$ {calculations.priceBeforeTax.toFixed(2)}</Text>
          </View>
          
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Imposto:</Text>
            <Text style={styles.calculationValue}>R$ {calculations.tax.toFixed(2)}</Text>
          </View>
          
          <View style={[styles.calculationRow, styles.finalCalculationRow]}>
            <Text style={styles.finalCalculationLabel}>Preço Final:</Text>
            <Text style={styles.finalCalculationValue}>R$ {calculations.finalPrice.toFixed(2)}</Text>
          </View>
        </AppleCard>

        {/* Botões de Ação */}
        <View style={styles.actionButtons}>
          <AppleButton
            title={product ? 'Atualizar Produto' : 'Salvar Produto'}
            onPress={handleSubmit}
            variant="primary"
            size="large"
            disabled={loading}
            style={styles.saveButton}
          />
          
          {product && (
            <AppleButton
              title="Remover Produto"
              onPress={handleRemoveProduct}
              variant="destructive"
              size="large"
              style={styles.removeButton}
            />
          )}
          
          {!product && (
            <AppleButton
              title="Limpar Campos"
              onPress={clearForm}
              variant="secondary"
              size="large"
              style={styles.clearButton}
            />
          )}
        </View>

      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  content: {
    padding: 16,
  },
  imageCard: {
    marginBottom: 16,
  },
  imageContainer: {
    alignItems: 'center',
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderStyle: 'dashed',
  },
  imageText: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 8,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  additionalCostRow: {
    marginBottom: 16,
  },
  costInputs: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  removeButton: {
    padding: 8,
    marginTop: 8,
    alignSelf: 'center',
  },
  marginTypeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    padding: 4,
    marginBottom: 16,
  },
  marginTypeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  marginTypeButtonActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  marginTypeText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#8E8E93',
  },
  marginTypeTextActive: {
    color: '#1D1D1F',
  },
  finalPriceCard: {
    backgroundColor: '#007AFF',
    marginBottom: 16,
  },
  finalPriceLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  finalPriceValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  calculationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5EA',
  },
  calculationLabel: {
    fontSize: 16,
    color: '#1D1D1F',
  },
  calculationValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1D1D1F',
  },
  finalCalculationRow: {
    borderBottomWidth: 0,
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  finalCalculationLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D1D1F',
  },
  finalCalculationValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007AFF',
  },
  actionButtons: {
    marginTop: 24,
    marginBottom: 32,
    gap: 12,
  },
  saveButton: {
    // Estilos já definidos no componente
  },
  clearButton: {
    // Estilos já definidos no componente
  },
});