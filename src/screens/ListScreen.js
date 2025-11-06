import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//Importa nossos dados mockados
import { CATALOG_DATA } from '../data/items';

//Tela de Lista:
export default function ListScreen({ navigation }) {
  //Função que renderiza cada item da lista
  const renderItem = ({ item }) => (
    //Cada item é "clicável" (TouchableOpacity)
    <TouchableOpacity
      style={styles.itemContainer}
      //Ação de navegação: vai para 'Details' e ela passa o 'item' inteiro
      onPress={() => navigation.navigate('Details', { item: item })}
    >
      <View>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemPrice}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/*A FlatList renderiza o array de dados */}
      <FlatList
        data={CATALOG_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
}

//Estilos:
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  itemContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 2, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  itemPrice: {
    fontSize: 16,
    color: '#007bff',
    marginTop: 4,
  },
});