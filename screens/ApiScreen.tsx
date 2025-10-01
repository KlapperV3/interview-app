import React from 'react';
import {useGetProductsQuery, useGetUsersQuery} from '../service/apiService';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {ProductList, UserList} from '../components';

export default function ApiScreen() {
  // Deconstruct the result of the hook calls
  const {
    data: users,
    error: usersError,
    isLoading: usersLoading,
  } = useGetUsersQuery();
  const {
    data: products,
    error: productsError,
    isLoading: productsLoading,
  } = useGetProductsQuery();

  if (usersLoading || productsLoading) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  } else if (usersError || productsError) {
    return (
      <View>
        <Text>Error fetching data</Text>
      </View>
    );
  }
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <UserList users={users!} />
      </View>
      <View style={styles.card}>
        <ProductList products={products!} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    //For iOS :
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,

    //For android :
    elevation: 3,
  },
});
