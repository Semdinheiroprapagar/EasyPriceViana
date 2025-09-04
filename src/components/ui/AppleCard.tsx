import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface AppleCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  padding?: number;
  margin?: number;
}

export const AppleCard: React.FC<AppleCardProps> = ({ 
  children, 
  style, 
  padding = 16,
  margin = 0 
}) => {
  return (
    <View style={[
      styles.card,
      {
        padding,
        margin,
      },
      style
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: '#E5E5EA',
  },
});
