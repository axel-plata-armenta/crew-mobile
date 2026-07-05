import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ChatscreenScreen() {
  return (
    <View style={styles.container}>
      <Text>Chatscreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
