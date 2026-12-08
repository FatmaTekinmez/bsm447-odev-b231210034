import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { kitapAdi } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Kitap Detayı</Text>
      <Text style={styles.altYazi}>Seçilen Kitap: {kitapAdi}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' },
  baslik: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#0F172A' },
  altYazi: { fontSize: 15, color: '#475569' },
});