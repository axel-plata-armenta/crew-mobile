import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function CrewnavigatorScreen() {
  return (
    <View style={styles.container}>
      <Text>Crewnavigator</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
