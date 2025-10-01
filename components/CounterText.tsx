import React from "react";
import { StyleSheet, Text, TextStyle, ViewStyle } from "react-native";

type Props = {
    children : React.ReactNode,
    style? : TextStyle;
};

const CounterText = ({children, style} : Props) => (
    <Text style={[styles.text, style]} >{children}</Text>
);

const styles = StyleSheet.create({
    text : {
        color : 'rgb(50, 50, 50)',
        fontSize : 80,
        fontWeight : 'bold',
    }
});

export default CounterText;