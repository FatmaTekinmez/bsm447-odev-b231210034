import React from 'react';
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

export default function DetailScreen({ route }) {
  const { kitap } = route.params || {};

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

  // Öndeki net kapak için 300x300, arkadaki bulanık kapak için 100x100 URL kullanıyoruz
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
      {/* Yazıların ve kartların her kapak renginde net okunması için hafif saydam katman */}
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

          {/* Apple Podcasts'ta Aç Düğmesi */}
          <TouchableOpacity style={styles.appleButton} onPress={baglantiyiAc}>
            <Ionicons name="open-outline" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.appleButtonText}>Apple Podcasts'ta aç</Text>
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
    backgroundColor: 'rgba(54, 31, 56, 0.45)', // Kapak rengini koruyup kontrast sağlar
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
    color: '#E2E8F0',
    textAlign: 'center',
  },
  bilgiKarti: {
    //backgroundColor: '#2c2525', // Hafif şeffaf beyaz kart
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  bilgiSatiri: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  etiket: {
    fontSize: 15,
    color: '#f5f8fb',
    fontWeight: 'bold',
    fontStyle: 'italic',
    
   
  },
  deger: {
    fontSize: 15,
    color: '#f8f9fa',
   // fontWeight: 'bold',
   
  },
  ayrac: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  appleButton: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
  },
  appleButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});