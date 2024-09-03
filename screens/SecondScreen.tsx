import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

export default function SecondScreen() {
    const navigation = useNavigation();

  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.goBack()}>
            <Text style={{  }}>Home</Text>
        </TouchableOpacity>
      <Text style={{ fontSize: 30, fontWeight: 'bold' }}>Second screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    margin: 15,
  },
  navItem: {
    borderBottomWidth: 1,
    borderColor: '#20232a',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 70,
    marginTop: 15,
  },
});
