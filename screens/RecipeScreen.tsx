import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createStaticNavigation, useNavigation} from '@react-navigation/native';
import {Button} from '@react-navigation/elements';

const RecipeScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Try a new recipe</Text>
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
    marginBottom: 20,
    color: '#6402d3',
  },
});
