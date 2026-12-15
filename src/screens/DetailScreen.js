import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Telefon hafızasında verileri tutacağımız anahtar isim
const STORAGE_KEY = '@kaydedilen_kitaplar';

export default function DetailScreen({ route }) {
  const { kitap } = route.params || {};
  const [kayitliMi, setKayitliMi] = useState(false);

  // Ekran açıldığında bu kitabın daha önce kaydedilip kaydedilmediğini kontrol et
  useEffect(() => {
    const kayitDurumunuKontrolEt = async () => {
      if (!kitap) return;
      try {
        const mevcutVeri = await AsyncStorage.getItem(STORAGE_KEY);
        const liste = mevcutVeri ? JSON.parse(mevcutVeri) : [];
        const varMi = liste.some((item) => item.collectionId === kitap.collectionId);
        setKayitliMi(varMi);
      } catch (error) {
        console.log('Okuma hatası:', error);
      }
    };

    kayitDurumunuKontrolEt();
  }, [kitap]);

  // Kaydet / Kaydedilenlerden Çıkar düğmesine basıldığında çalışır
  const kaydetmeDurumuDegistir = async () => {
    try {
      const mevcutVeri = await AsyncStorage.getItem(STORAGE_KEY);
      let liste = mevcutVeri ? JSON.parse(mevcutVeri) : [];

      if (kayitliMi) {
        // Zaten kayıtlıysa listeden çıkar
        liste = liste.filter((item) => item.collectionId !== kitap.collectionId);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
        setKayitliMi(false);
      } else {
        // Kayıtlı değilse listeye ekle
        liste.push(kitap);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
        setKayitliMi(true);
      }
    } catch (error) {
      Alert.alert('Hata', 'İşlem sırasında bir sorun oluştu.');
    }
  };

  if (!kitap) {
    return (
      <View style={styles.merkezKutu}>
        <Text>Kitap bilgisi bulunamadı.</Text>
      </View>
    );
  }

  // Yayın tarihinden bugüne kaç gün geçtiğini hesaplar ("x gün önce")
  const gunFarkiHesapla = (tarihMetni) => {
    if (!tarihMetni) return 'Bilinmiyor';

    const yayinTarihi = new Date(tarihMetni);
    const bugun = new Date();
    const farkMilisaniye = bugun - yayinTarihi;
    const gunSayisi = Math.floor(farkMilisaniye / (1000 * 60 * 60 * 24));

    if (gunSayisi <= 0) return 'Bugün';
    return `${gunSayisi} gün önce`;
  };

  // "Apple Podcasts'ta aç" düğmesi fonksiyonu
  const baglantiyiAc = async () => {
    if (!kitap.collectionViewUrl) {
      Alert.alert('Uyarı', 'Bu kayıt için bağlantı bulunamadı.');
      return;
    }

    try {
      await Linking.openURL(kitap.collectionViewUrl);
    } catch (error) {
      Alert.alert('Hata', 'Bağlantı açılamadı.');
    }
  };

  const buyukKapakUrl = kitap.artworkUrl100
    ? kitap.artworkUrl100.replace('100x100bb', '300x300bb')
    : null;
  const bulanikArkaPlanUrl = kitap.artworkUrl100 || null;

  return (
    <ImageBackground
      source={bulanikArkaPlanUrl ? { uri: bulanikArkaPlanUrl } : null}
      style={styles.arkaPlanResim}
      blurRadius={15}
    >
      <View style={styles.saydamKatman}>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Üst Kapak ve Başlık Alanı */}
          <View style={styles.ustAlan}>
            {buyukKapakUrl && (
              <Image source={{ uri: buyukKapakUrl }} style={styles.kapakResmi} />
            )}
            <Text style={styles.kitapAdi}>{kitap.collectionName}</Text>
            <Text style={styles.yazarAdi}>{kitap.artistName}</Text>
          </View>

          {/* Detay Bilgileri Kartı */}
          <View style={styles.bilgiKarti}>
            <View style={styles.bilgiSatiri}>
              <Text style={styles.etiket}>Tür</Text>
              <Text style={styles.deger}>{kitap.primaryGenreName || 'Belirtilmemiş'}</Text>
            </View>

            <View style={styles.ayrac} />

            <View style={styles.bilgiSatiri}>
              <Text style={styles.etiket}>Bölüm Sayısı</Text>
              <Text style={styles.deger}>{kitap.trackCount ?? 'Bilinmiyor'}</Text>
            </View>

            <View style={styles.ayrac} />

            <View style={styles.bilgiSatiri}>
              <Text style={styles.etiket}>Yayın Tarihi</Text>
              <Text style={styles.deger}>{gunFarkiHesapla(kitap.releaseDate)}</Text>
            </View>
          </View>

          {/* Kaydet / Kaydedilenlerden Çıkar Düğmesi (5. Gün Eklentisi) */}
          <TouchableOpacity
            style={[
              styles.kaydetButton,
              kayitliMi ? styles.cikarButton : styles.ekleButton,
            ]}
            onPress={kaydetmeDurumuDegistir}
          >
            <Ionicons
              name={kayitliMi ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color="#000000"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.butonMetni}>
              {kayitliMi ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
            </Text>
          </TouchableOpacity>

          {/* Apple Podcasts'ta Aç Düğmesi */}
          <TouchableOpacity style={styles.appleButton} onPress={baglantiyiAc}>
            <Ionicons name="open-outline" size={20} color="#0c0c0c" style={{ marginRight: 8 }} />
            <Text style={styles.butonMetni}>Apple Podcasts'ta aç</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  arkaPlanResim: {
    flex: 1,
    backgroundColor: '#1E293B',
  },
  saydamKatman: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
  },
  container: {
    padding: 16,
    flexGrow: 1,
  },
  merkezKutu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ustAlan: {
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 12,
  },
  kapakResmi: {
    width: 160,
    height: 160,
    borderRadius: 14,
    marginBottom: 14,
    backgroundColor: '#E2E8F0',
  },
  kitapAdi: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 6,
  },
  yazarAdi: {
    fontSize: 15,
    fontWeight: '600',
    fontStyle: 'italic',
    color: '#E2E8F0',
    textAlign: 'center',
  },
  bilgiKarti: {
   // backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  bilgiSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  etiket: {
    fontSize: 15,
    color: '#f4f6fa',
    fontWeight: '600',
  },
  deger: {
    fontSize: 15,
    color: '#f3f5f9',
    fontWeight: 'bold',
  },
  ayrac: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  kaydetButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  ekleButton: {
    backgroundColor: '#27bf40', // Yeşil: Kaydet
  },
  cikarButton: {
    backgroundColor: '#DC2626', // Kırmızı: Kaydedilenlerden çıkar
  },
  appleButton: {
    backgroundColor: '#f9fbff',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
  },
  butonMetni: {
    color: '#0c0c0c',
    fontSize: 16,
    fontWeight: 'bold',
  },
});