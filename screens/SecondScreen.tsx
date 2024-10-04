// screens/SecondScreen.tsx
import React from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import {useFetchProductsQuery} from '../store/api';

interface SecondScreenProps {
  navigation: any;
}

const SecondScreen: React.FC<SecondScreenProps> = ({navigation}) => {
  const {data: product, error, isLoading} = useFetchProductsQuery(undefined);
  // console.log({product, error, isLoading});

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Second Screen</Text>
      <Button
        title="Go Back to Home"
        onPress={() => navigation.navigate('Home')}
      />
      {isLoading && <ActivityIndicator size="large" color="#0000ff" />}
      {error && <Text style={styles.error}>Error fetching product</Text>}
      {product && (
        <View style={styles.productContainer}>
          <Text style={styles.productTitle}>{product.title}</Text>
          <View style={styles.priceAndRatingContainer}>
            <Text style={styles.productPrice}>{product.price}$</Text>
            <Text style={styles.productRate}>
              {product.rating.rate}/5 ⭐️ {product.rating.count} comments
            </Text>
          </View>
          <Image
            source={{uri: product.image}}
            style={styles.productImage}
            resizeMode="contain"
          />
          <Text style={styles.productDescription}>{product.description}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  error: {
    color: 'red',
    marginTop: 10,
  },
  productContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  productPrice: {
    fontSize: 16,
    color: 'green',
  },
  productDescription: {
    marginTop: 10,
    textAlign: 'center',
  },
  productImage: {
    width: 150,
    height: 150,
    marginVertical: 10,
  },
  productRate: {
    color: 'orange',
  },
  priceAndRatingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
});

export default SecondScreen;
