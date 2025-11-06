import React from 'react';
// Importa o criador do Stack Navigator
import { createStackNavigator } from '@react-navigation/stack';
// Importa as telas
import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    // Define as rotas do Stack
    <Stack.Navigator initialRouteName="List">
      <Stack.Screen
        name="List"
        component={ListScreen}
        options={{ title: 'Catálogo de Produtos' }} // A tela inicial é a ListScreen
      />
      <Stack.Screen
        name="Details"
        component={DetailScreen}
        options={{ title: 'Detalhes do Produto' }} // A segunda é a DetailScreen
      />
    </Stack.Navigator>
  );
}