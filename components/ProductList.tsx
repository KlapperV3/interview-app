import React from 'react';
import {View, Text, StyleSheet, Image, SectionList} from 'react-native';

interface ProductListProps {
  products: Product[];
}

export default function ProductList({products}: ProductListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Products</Text>
      <View>
        <SectionList
          scrollEnabled={false}
          sections={[{title: 'Products', data: products}]}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => (
            <View>
              <Text style={styles.productTitle}>{item.title} : </Text>
              <View style={styles.card}>
                <Image source={{uri: item.image}} style={styles.image} />
                <View style={styles.informations}>
                  <Text style={styles.text}>{item.description}</Text>
                  <Text style={styles.price}>{item.price}€</Text>
                </View>
              </View>
            </View>
          )}
          ItemSeparatorComponent={() => (
            <View style={styles.itemSeparator} />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  title: {
    fontWeight: '900',
    fontSize: 50,
    textTransform: 'capitalize',
    textAlign: 'right',
    color: '#7b3591',
    letterSpacing: 8,
    borderBottomColor: '#7b3591',
    borderBottomWidth: 5,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: '600',
    textTransform: 'capitalize',
    color: '#7b3591',
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
  },
  informations: {
    flex: 1,
  },
  price: {
    fontSize: 30,
    fontWeight: '900',
    color: 'green',
    textAlign: 'right',
  },
  text: {
    fontSize: 12,
    textAlign: 'right',
    paddingBottom: 10,
  },
  itemSeparator: {
    height: 5, 
    backgroundColor: '#7b3591'
  }
});
