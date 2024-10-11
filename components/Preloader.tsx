// outsource dependencies
import React from 'react';
import {StyleSheet, ActivityIndicator, View} from 'react-native';

const Preloader = () => {
  return (
    <View style={styles.preloader}>
      <ActivityIndicator size="large" color="#3498db" />
    </View>
  );
}

const styles = StyleSheet.create({
  preloader: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default React.memo(Preloader);
