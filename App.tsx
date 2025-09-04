import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from './src/store/useStore';

// Importar telas do Cost Calculator Pro
import ProductsScreen from './src/screens/ProductsScreen';
import ProductFormScreen from './src/screens/ProductFormScreen';
import CalculationsScreen from './src/screens/CalculationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigator para Cadastro de Produtos (Calculadora)
function ProductFormStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTintColor: '#1D1D1F',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 17,
        },
      }}
    >
      <Stack.Screen 
        name="ProductForm" 
        component={ProductFormScreen}
        options={{ title: 'Cadastrar Produto' }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator para Produtos e Cálculos
function ProductsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
          shadowColor: 'transparent',
          elevation: 0,
        },
        headerTintColor: '#1D1D1F',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 17,
        },
      }}
    >
      <Stack.Screen 
        name="ProductsList" 
        component={ProductsScreen}
        options={{ title: 'Produtos' }}
      />
      <Stack.Screen 
        name="ProductForm" 
        component={ProductFormScreen}
        options={{ title: 'Editar Produto' }}
      />
      <Stack.Screen 
        name="Calculations" 
        component={CalculationsScreen}
        options={{ title: 'Cálculos' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  const { initialize } = useStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;

              if (route.name === 'Cadastrar') {
                iconName = focused ? 'add-circle' : 'add-circle-outline';
              } else if (route.name === 'Produtos') {
                iconName = focused ? 'cube' : 'cube-outline';
              } else if (route.name === 'Histórico') {
                iconName = focused ? 'list' : 'list-outline';
              } else {
                iconName = 'home-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: '#8E8E93',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopColor: '#E5E5EA',
              borderTopWidth: 0.5,
              paddingTop: 8,
              paddingBottom: 8,
              height: 88,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '500',
              marginTop: 4,
            },
            headerStyle: {
              backgroundColor: '#FFFFFF',
              shadowColor: 'transparent',
              elevation: 0,
            },
            headerTintColor: '#1D1D1F',
            headerTitleStyle: {
              fontWeight: '600',
              fontSize: 17,
            },
          })}
        >
          <Tab.Screen 
            name="Cadastrar" 
            component={ProductFormStack}
            options={{ 
              title: 'Cadastrar',
              headerShown: false,
            }}
          />
          <Tab.Screen 
            name="Produtos" 
            component={ProductsStack}
            options={{ 
              title: 'Produtos',
              headerShown: false,
            }}
          />
          <Tab.Screen 
            name="Histórico" 
            component={CalculationsScreen}
            options={{ 
              title: 'Histórico',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}