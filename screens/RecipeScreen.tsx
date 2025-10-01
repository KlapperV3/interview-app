//TODO : utiliser FlatList à la place du .map après avoir réglé le probleme de conflit de rendu avec le reste du composant

import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {createStaticNavigation, useNavigation} from '@react-navigation/native';
import {Button} from '@react-navigation/elements';
import {useGetRecipeQuery} from '../store/feature/recipe/recipe';

const RecipeScreen = () => {
  const navigation = useNavigation();

  const {data, error, isLoading} = useGetRecipeQuery(1);

  if (isLoading) {
    return <Text style={styles.errorMessage}>Loading recipes</Text>;
  }
  if (error || !data) {
    return <Text style={styles.errorMessage}>Error loading recipe</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Try a new recipe</Text>
      <View style={styles.recipeContainer}>
        <Text>{data.name}</Text>
        <Text>Cooking time: {data.cookTimeMinutes} minutes</Text>
        <Text>Ingredients: </Text>
        <View>
          {data.ingredients.map((ingredient: string, index: number) => (
            <Text key={index}>• {ingredient}</Text>
          ))}
        </View>
      </View>
      <Button onPress={() => navigation.goBack()}>
        Go back to Counter App
      </Button>
    </View>
  );
};

export default RecipeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 30,
    marginBottom: 0,
    color: '#6402d3',
  },
  errorMessage: {
    fontWeight: 'bold',
    fontSize: 30,
    color: 'red',
    textAlign: 'center',
    marginTop: 50,
  },
  recipeContainer: {
    marginBottom: 100,
    gap: 10,
  },
});
