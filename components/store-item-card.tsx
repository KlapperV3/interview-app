import React from 'react';
import { View, StyleSheet, Image, Text } from 'react-native';
import { StoreItem } from '../models/store-item.entity';

export const StoreItemCard = ({item} : { item: StoreItem }) => {
  return (
    <View style={styles.container}>
      <View style={styles.innerWrapper}>
        <View>
          <Image
            style={{ height: 100, width: 100 }}
            source={{uri: item.image}}
          />
          <Text style={styles.priceAndRating}>{`Price: ${item.price}`}</Text>
          <Text style={styles.priceAndRating}>{`Raiting: ${item.rating.rate} / ${item.rating.count}`}</Text>
        </View>
        <View style={styles.dataSection}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
    maxWidth: '100%',
    alignSelf: 'stretch',
    borderRadius: 8,
    backgroundColor: 'white',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    padding: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'black',
  },
  innerWrapper: {
    display: 'flex',
    flexDirection: 'row',
  },
  dataSection: {
    display: 'flex',
    flexDirection: 'column',
    marginLeft: 8,
  },
  title: {
    fontSize: 16, 
    color: 'blue',
    display: 'flex',
    maxWidth: '80%'
  },
  description: {
    marginTop: 8,
    fontSize: 12, 
    color: 'black',
    maxWidth: '80%'
  },
  priceAndRating: {
    fontSize: 12,
    marginTop: 8,
  }
});
