// outsource dependencies
import React from 'react';
import {StyleSheet, Text} from 'react-native';

interface ErrorTextProps {
  text: string;
}

const ErrorText: React.FC<ErrorTextProps> = ({ text }) => {
  return (
    <Text style={styles.errorText}>{text}</Text>
  );
}

const styles = StyleSheet.create({
  errorText: {
    marginVertical: 10,
    color: '#e8483b',
    textAlign: 'center',
    fontSize: 24
  },
});

export default React.memo(ErrorText);
