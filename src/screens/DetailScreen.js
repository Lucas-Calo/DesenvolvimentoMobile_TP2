import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//Tela de Detalhes
export default function DetailScreen({ route }) {
  // Recebe o item
  const { item } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      {/*Exibe todas as informações do item */}
      
      <Image source={item.image} style={styles.image} />
      
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{item.title}</Text>
        
        <Text style={styles.price}>{item.price}</Text>
        
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </SafeAreaView>
  );
}

// Estilos:
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  image: {
    width: 300,        
    height: 300,    
    resizeMode: 'contain',
    alignSelf: 'center',  
    marginVertical: 16,
  },
  infoContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#007bffff',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
});