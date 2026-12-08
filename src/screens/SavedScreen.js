import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function KaydedilenlerScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Kaydedilenler</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' },
  baslik: { fontSize: 18, fontWeight: 'bold', color: '#0F172A' },
});