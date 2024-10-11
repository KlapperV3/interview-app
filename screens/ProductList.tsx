// outsource dependencies
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import React, {memo, useCallback, useMemo, useRef, useState} from 'react';
import {FlatList, StyleSheet, Text, View, Image, ActivityIndicator, TouchableOpacity} from 'react-native';

// local dependencies
import {ROUTE} from "../constants";
import ErrorText from "../components/ErrorText";
import Preloader from "../components/Preloader";
import {RootStackParamList} from "../navigationTypes";
import {useGetCategoriesQuery, useGetProductsQuery, ProductList as ProductType} from '../services/fakeStoreApi';

// configure
const PRODUCT_HEIGHT = 200;

type ProductListNavigationProp = NativeStackNavigationProp<RootStackParamList, typeof ROUTE.PRODUCT_LIST>;
interface ProductListProps {
  navigation: ProductListNavigationProp;
}

function ProductList({ navigation }: ProductListProps) {
  // prepare lazy load for list
  const [limit, setLimit] = useState(10);
  const [category, setCategory] = useState('');
  const loadMore = useCallback(() => {
    setLimit((prevLimit) => prevLimit + 10);
  }, []);

  // handle category filter
  const handleCategoryFilter = useCallback((value : string) => setCategory(value), [])

  const {
    error,
    isLoading,
    data: products,
  } = useGetProductsQuery({limit, category});

  // optimization list
  const getListLayout = useCallback((_data: unknown, index: number) => ({
    length: PRODUCT_HEIGHT,
    offset: PRODUCT_HEIGHT * index,
    index
  }), [])

  // navigation
  const goToProduct = useCallback((id: number) => {
    navigation.navigate(ROUTE.PRODUCT, {id});
  }, [navigation])

 // the different states of data fetching.
  if (isLoading) return <Preloader />
  if (error) return <ErrorText text="Error fetching products" />;

  return (
    <FlatList
      data={products}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      getItemLayout={getListLayout}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={<CategoriesList onFilter={handleCategoryFilter} />}
      ListFooterComponent={
        isLoading
          ? <View style={styles.footer}>
            <ActivityIndicator size="large" />
          </View>
          : null
      }
      renderItem={({ item }) => <ProductItem item={item} handleNavigation={goToProduct}  />}
    />
  );
}

export default memo(ProductList);

// PRODUCT ITEM
interface ProductItemProps {
  item: ProductType;
  handleNavigation: (id: number) => void;
}

const ProductItem = memo(function ProductItem({ handleNavigation, item } : ProductItemProps) {

  const handlePress = useCallback(() => handleNavigation(item.id), [handleNavigation]);

  return <TouchableOpacity onPress={handlePress} style={styles.productContainer}>
    <Image source={{ uri: item.image }} style={styles.productImage} />
    <View style={styles.productDetails}>
      <Text
        numberOfLines={2}
        style={styles.productTitle}
      >
        {item.title}
      </Text>
      <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
      <Text
        numberOfLines={5}
        style={styles.productDescription}
      >
        {item.description}
      </Text>
    </View>
  </TouchableOpacity>
})

// CATEGORIES FILTER
interface CategoriesListProps {
  onFilter: (category: string) => void;
}

const CategoriesList = memo(function CategoriesList({ onFilter }: CategoriesListProps) {
  const { data: categories } = useGetCategoriesQuery();

  // prepare list
  const listRef = useRef<FlatList>(null);
  const [activeCategory, setActiveCategory] = useState('');

  // list animation behavior
  const scrollToActiveCategory = useCallback((index: number) => {
    if (listRef.current) {
      listRef.current.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
    }
  }, []);
  const categoriesList = useMemo(() => (categories ?? [])
    .map((category, index) => {
      const isActive = activeCategory === category;
      return {
        category,
        isActive,
        onPress: () => {
          const newCategory = isActive ? '' : category;
          onFilter(newCategory);
          setActiveCategory(newCategory);
          if (!isActive) scrollToActiveCategory(index);
        },
      }
  }), [categories, activeCategory, scrollToActiveCategory, onFilter])

  return (
    <FlatList
      horizontal
      ref={listRef}
      data={categoriesList}
      style={styles.categoryList}
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.category}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={item.onPress} style={[styles.categoryContainer, item.isActive && styles.activeCategoryContainer]}>
          <Text style={[styles.categoryText, item.isActive && styles.activeCategoryText]}>{item.category}</Text>
        </TouchableOpacity>
      )}
    />
  );
})

const styles = StyleSheet.create({
  productContainer: {
    flexDirection: 'row',
    height: PRODUCT_HEIGHT,
    padding: 10,
    margin: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  productImage: {
    alignSelf: 'center',
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  productDetails: {
    flex: 1,
    marginLeft: 10,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  productPrice: {
    fontSize: 16,
    color: '#4CAF50',
    marginTop: 5,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  footer: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryList: {
    marginTop: 16,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginVertical: 10,
    marginHorizontal: 4,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#3498db'
  },
  categoryText: {
    color: '#3498db',
    fontSize: 18,
    fontWeight: 'bold',
  },
  activeCategoryContainer: {
    borderColor: '#4CAF50',
  },
  activeCategoryText: {
    color: '#4CAF50',
  }
});
