import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const API_URL = 'https://itunes.apple.com/search?limit=25&term=children&entity=audiobook';

export default function ListScreen({ navigation }) {
  // 1. State (Durum) Tanımlamaları
  const [kitaplar, setKitaplar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  // 2. API'den Veri Çekme Fonksiyonu
  const verileriGetir = async () => {
    setYukleniyor(true);
    setHata(null);

    try {
      // Yükleniyor ekranının net görünmesi için 1.5 saniye (1500 ms) bekleme
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const cevap = await fetch(API_URL);

      if (!cevap.ok) {
        throw new Error('Sunucudan geçerli yanıt alınamadı.');
      }

      const jsonVeri = await cevap.json();
      setKitaplar(jsonVeri.results || []);
    } catch (err) {
      setHata('Veriler yüklenemedi.');
    } finally {
      setYukleniyor(false);
    }
  };

  // 3. Ekran İlk Açıldığında Veriyi Otomatik Çek
  useEffect(() => {
    verileriGetir();
  }, []);

  // 4. Ek Kural 5: Yükleniyor Durumu
  if (yukleniyor) {
    return (
      <View style={styles.merkezKutu}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.bilgiMetni}>Sesli kitaplar yükleniyor...</Text>
      </View>
    );
  }

  // 5. Ek Kural 5: Hata Durumu ve "Tekrar dene" Düğmesi
  if (hata) {
    return (
      <View style={styles.merkezKutu}>
        <Text style={styles.hataMetni}>{hata}</Text>
        <TouchableOpacity style={styles.tekrarButton} onPress={verileriGetir}>
          <Text style={styles.tekrarButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 6. Her Bir Kitap Satırının Görünümü
  const kitapSatiriCiz = ({ item }) => (
    <TouchableOpacity
      style={styles.kart}
      onPress={() => navigation.navigate('Detay', { kitap: item })}
    >
      <Image
        source={{ uri: item.artworkUrl100 }}
        style={styles.kapakResmi}
      />
      <View style={styles.bilgiAlani}>
        <Text style={styles.kitapAdi} numberOfLines={2}>
          {item.collectionName}
        </Text>
        <Text style={styles.yazarAdi} numberOfLines={1}>
          {item.artistName}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // 7. Ana Liste Ekranı
  return (
    <View style={styles.container}>
      <FlatList
        data={kitaplar}
        keyExtractor={(item) => item.collectionId.toString()}
        renderItem={kitapSatiriCiz}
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
  merkezKutu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8FAFC',
  },
  bilgiMetni: {
    marginTop: 12,
    fontSize: 15,
    color: '#475569',
  },
  hataMetni: {
    fontSize: 16,
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 16,
  },
  tekrarButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  tekrarButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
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
    elevation: 2, // Android gölgesi
    shadowColor: '#000', // iOS gölgesi
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  kapakResmi: {
    width: 65,
    height: 65,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  bilgiAlani: {
    flex: 1,
    marginLeft: 12,
  },
  kitapAdi: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  yazarAdi: {
    fontSize: 14,
    color: '#64748B',
  },
});