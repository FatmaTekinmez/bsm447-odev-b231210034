import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@kaydedilen_kitaplar';

export default function SavedScreen({ navigation }) {
  const [kayitliKitaplar, setKayitliKitaplar] = useState([]);

  // Kaydedilenler sekmesine her geçildiğinde hafızadaki güncel listeyi oku
  const verileriYukle = async () => {
    try {
      const mevcutVeri = await AsyncStorage.getItem(STORAGE_KEY);
      setKayitliKitaplar(mevcutVeri ? JSON.parse(mevcutVeri) : []);
    } catch (error) {
      console.log('Kayıtlar okunamadı:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      verileriYukle();
    }, [])
  );

  // Listeden doğrudan silme fonksiyonu
  const kaydiSil = async (collectionId) => {
    try {
      const guncelListe = kayitliKitaplar.filter((item) => item.collectionId !== collectionId);
      setKayitliKitaplar(guncelListe);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(guncelListe));
    } catch (error) {
      console.log('Silme hatası:', error);
    }
  };

  // Henüz hiç kitap kaydedilmemişse gösterilecek boş ekran
  if (kayitliKitaplar.length === 0) {
    return (
      <View style={styles.bosKutu}>
        <Ionicons name="bookmark-outline" size={54} color="#94A3B8" />
        <Text style={styles.bosBaslik}>Henüz kaydedilen kitap yok</Text>
        <Text style={styles.bosAciklama}>
          Liste ekranından bir sesli kitabın detayına girip kaydedebilirsiniz.
        </Text>
      </View>
    );
  }

  const kayitSatiriCiz = ({ item }) => (
    <TouchableOpacity
      style={styles.kart}
      onPress={() => navigation.navigate('Detay', { kitap: item })}
    >
      <Image source={{ uri: item.artworkUrl100 }} style={styles.kapakResmi} />
      <View style={styles.bilgiAlani}>
        <Text style={styles.kitapAdi} numberOfLines={2}>
          {item.collectionName}
        </Text>
        <Text style={styles.yazarAdi} numberOfLines={1}>
          {item.artistName}
        </Text>
      </View>

      {/* Doğrudan Silme İkonu */}
      <TouchableOpacity
        style={styles.silButton}
        onPress={() => kaydiSil(item.collectionId)}
      >
        <Ionicons name="trash-outline" size={22} color="#DC2626" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={kayitliKitaplar}
        keyExtractor={(item) => item.collectionId.toString()}
        renderItem={kayitSatiriCiz}
        contentContainerStyle={styles.listeIcerik}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  bosKutu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8FAFC',
  },
  bosBaslik: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 12,
    marginBottom: 6,
  },
  bosAciklama: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
  listeIcerik: {
    padding: 12,
  },
  kart: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  kapakResmi: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  bilgiAlani: {
    flex: 1,
    marginLeft: 12,
  },
  kitapAdi: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  yazarAdi: {
    fontSize: 13,
    color: '#64748B',
  },
  silButton: {
    padding: 8,
  },
});