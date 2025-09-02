// filepath: d:\Lab ACT 2\NavProject\screens\HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen({ route }) {
  const { userName } = route.params || {};
  return (
    <View style={styles.container}>
      <Text>Welcome, {userName || 'User'}!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});