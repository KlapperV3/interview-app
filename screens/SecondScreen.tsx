import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {ActivityIndicator, SectionList, StyleSheet, Text, View} from 'react-native';
import { useGetProductsListQuery } from '../api/fakestoreapi';
import { StoreItemCard } from '../components/store-item-card';

export default function SecondScreen() {
  const { data, error, isLoading } = useGetProductsListQuery();

  if (isLoading) {
    return (
    <View style={styles.container}>
       <ActivityIndicator size="large" color='green' />
    </View>
    );
  }
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error happned while loading data!</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <SectionList
        sections={data!}
        renderItem={({item})=>(
          <StoreItemCard item={item}/>
        )}
        renderSectionHeader={({section})=>(
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{section.category}</Text>
          </View>
          
        )}
        keyExtractor={item=>item.id.toString()}
        stickySectionHeadersEnabled
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    fontWeight: '600',
  },
  sectionHeader: {
    backgroundColor: 'white',
    paddingVertical: 4,
  },
  sectionHeaderText: {
    fontSize: 18,
    color: 'black',
    fontWeight: '700',
  }
});
