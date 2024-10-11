// outsource dependencies
import React, {memo} from "react";
import {View, Text, StyleSheet, Image} from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';

// local dependencies
import {ROUTE} from "../constants";
import Preloader from "../components/Preloader";
import ErrorText from "../components/ErrorText";
import {RootStackParamList} from "../navigationTypes";
import {useGetProductByIdQuery} from "../services/fakeStoreApi";

type ProductScreenProps = NativeStackScreenProps<RootStackParamList, typeof ROUTE.PRODUCT>;

function Product({ route } : ProductScreenProps) {
  const { data: product, error, isLoading } = useGetProductByIdQuery(route.params.id);

  if (isLoading) return <Preloader />;
  if (error) return <ErrorText text="Error fetching product" />
  if (!product) return <ErrorText text="No product data available" />
  return (
    <View style={styles.container}>
      <Image resizeMode="contain" source={{ uri: product.image }} style={styles.productImage} />
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>Rating: {product.rating.rate} / 5</Text>
          <Text style={styles.ratingCount}>({product.rating.count} reviews)</Text>
        </View>
      </View>
    </View>
  )
}

export default memo(Product)

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  productImage: {
    width: "100%",
    height: 200,
    borderRadius: 8,
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  category: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginTop: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rating: {
    fontSize: 14,
    color: '#FFD700',
  },
  ratingCount: {
    fontSize: 12,
    color: '#888',
    marginLeft: 8,
  },
});
