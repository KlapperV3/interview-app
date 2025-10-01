import React from "react";
import { StyleSheet, Text, ViewStyle } from "react-native";

type Props = {
    children : React.ReactNode,
    style? : ViewStyle;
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