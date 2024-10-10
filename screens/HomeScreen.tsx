// outsource dependencies
import React, {useCallback} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

// local dependencies
import { RootState } from "../store";
import CustomButton from "../components/CustomButton";
import { increment, decrement } from "../store/feature/counter/counterSlice";

export default function HomeScreen() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  /*
  * I used useCallback to memoize the dispatch functions for increment and decrement.
  * This prevents the functions from being recreated on every re-render, which can improve performance.
  */
  const handleIncrement = useCallback(() => dispatch(increment()), [dispatch]);
  const handleDecrement = useCallback(() => dispatch(decrement()), [dispatch]);

  return (
    <>
    <View style={styles.container}>
      <Text style={styles.counter}>{count}</Text>
      <View style={styles.containerButton}>
        <CustomButton title="DOWN" onPress={handleDecrement} />
        <CustomButton title="UP" onPress={handleIncrement} />
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  }
});
