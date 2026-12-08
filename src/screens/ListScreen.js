import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListScreen({ navigation }) { //fonksiyon app.js içinden kullanılabilsin die component olarak açılır
  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Çocuk Kitapları</Text>
      <Button
        title="Detay Ekranı"
        onPress={() => navigation.navigate('Detay', { kitapAdi: 'Örnek Sesli Kitap' })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0c6e4' },
  baslik: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#0F172A' },
});