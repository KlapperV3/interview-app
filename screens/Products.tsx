import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useGetProductsQuery } from '../store/feature/apiSlice';

export default function Products() {
  const navigation = useNavigation();
  const { data } = useGetProductsQuery();

  const goSecondScreen = () => {
    navigation.goBack();
  } 

  return (
    <View style={styles.container}>
        <Text style={{ fontWeight: 'bold', padding: 20, fontSize: '20' }}>Products</Text>
        <FlatList
            data={data}
            renderItem={({ item }) => (
            <View key={item.id}>
                <View style={{ flexDirection: 'row' }}>
                    <Image source={{ uri: item.image }} style={{ width: 120, height: 120, resizeMode: 'contain' }} />
                    <View style={{ padding: 15, marginBottom: 70 }}>
                        <Text style={{ width: 200, fontWeight: 'bold', paddingBottom: 4 }}>{item.title}</Text>
                        <Text>{item.price}</Text>
                    </View>
                </View>
            </View>
            )}
        />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 15,
  },
  navItem: {
    borderBottomWidth: 1,
    borderColor: '#20232a',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 70,
    marginTop: 15,
  },
});
