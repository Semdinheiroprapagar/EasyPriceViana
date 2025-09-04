import React, { useState } from 'react';
import { TextInput, Text, View, StyleSheet, TextInputProps, ViewStyle } from 'react-native';

interface MoneyInputProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  label?: string;
  value: number;
  onChangeValue: (value: number) => void;
  error?: string;
  containerStyle?: ViewStyle;
}

export const MoneyInput: React.FC<MoneyInputProps> = ({
  label,
  value,
  onChangeValue,
  error,
  containerStyle,
  style,
  ...props
}) => {
  const [displayValue, setDisplayValue] = useState(value.toString());

  const formatCurrency = (text: string): string => {
    // Remove tudo que não é número
    const numbers = text.replace(/\D/g, '');
    
    if (numbers === '') return '';
    
    // Converte para centavos e depois para reais
    const value = parseInt(numbers) / 100;
    
    return value.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const handleTextChange = (text: string) => {
    const formatted = formatCurrency(text);
    setDisplayValue(formatted);
    
    // Extrai o valor numérico
    const numbers = text.replace(/\D/g, '');
    if (numbers === '') {
      onChangeValue(0);
    } else {
      const numericValue = parseInt(numbers) / 100;
      onChangeValue(numericValue);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        <Text style={styles.currencySymbol}>R$</Text>
        <TextInput
          style={[styles.input, error && styles.inputError, style]}
          value={displayValue}
          onChangeText={handleTextChange}
          keyboardType="numeric"
          placeholder="0,00"
          placeholderTextColor="#999"
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    backgroundColor: '#FFF',
  },
  currencySymbol: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    paddingLeft: 12,
  },
  input: {
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 10,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#FF3B30',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 14,
    marginTop: 4,
  },
});