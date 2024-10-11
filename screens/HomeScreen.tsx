// outsource dependencies
import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// local dependencies
import { ROUTE } from '../constants';
import { RootState } from '../store';
import { RootStackParamList } from '../navigationTypes';
import CustomButton from '../components/CustomButton';
import { increment, decrement } from '../store/feature/counter/counterSlice';


type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, typeof ROUTE.HOME>;
interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  const goToSecondScreen = useCallback(
    () => navigation.navigate(ROUTE.SECOND_SCREEN),
    [navigation],
  );
  /*
   * I used useCallback to memoize the dispatch functions for increment and decrement.
   * This prevents the functions from being recreated on every re-render, which can improve performance.
   */
  const handleIncrement = useCallback(() => dispatch(increment()), [dispatch]);
  const handleDecrement = useCallback(() => dispatch(decrement()), [dispatch]);

  return (
    <View style={styles.container}>
      <CustomButton title="Second Screen" onPress={goToSecondScreen} />
      <Text style={styles.counter}>{count}</Text>
      <View style={styles.containerButton}>
        <CustomButton title="DOWN" onPress={handleDecrement} />
        <CustomButton title="UP" onPress={handleIncrement} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counter: {
    margin: 20,
    padding: 10,
    fontSize: 148,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  containerButton: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 'auto'
  },
});
