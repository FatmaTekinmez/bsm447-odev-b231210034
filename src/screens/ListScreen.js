import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const API_URL = 'https://itunes.apple.com/search?limit=25&term=children&entity=audiobook';

export default function ListScreen({ navigation }) {
  // 1. Veri ve Durum State'leri
  const [kitaplar, setKitaplar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  // 2. Arama ve Tür Filtresi State'leri (3. Gün Eklentisi)
  const [aramaMetni, setAramaMetni] = useState('');
  const [seciliTur, setSeciliTur] = useState('Tümü');

  // 3. API'den Canlı Veri Çekme Fonksiyonu
  const verileriGetir = async () => {
    setYukleniyor(true);
    setHata(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const cevap = await fetch(API_URL);

      if (!cevap.ok) {
        throw new Error('Sunucudan geçerli yanıt alınamadı.');
      }

      const jsonVeri = await cevap.json();
      setKitaplar(jsonVeri.results || []);
    } catch (err) {
      setHata('Veriler yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    verileriGetir();
  }, []);

  // 4. API'den Gelen Kitapların Benzersiz Türlerini (primaryGenreName) Çıkarma
  const turler = ['Tümü', ...new Set(kitaplar.map((item) => item.primaryGenreName).filter(Boolean))];

  // 5. Arama Metni ve Seçili Türe Göre Listeyi Süzme
  const filtrelenmisKitaplar = kitaplar.filter((item) => {
    // Tür kontrolü
    const turUyuyorMu = seciliTur === 'Tümü' || item.primaryGenreName === seciliTur;

    // Büyük/küçük harfe duyarsız arama kontrolü (kitap adı veya yazar adı)
    const aranan = aramaMetni.toLowerCase().trim();
    const kitapAdi = (item.collectionName || '').toLowerCase();
    const yazarAdi = (item.artistName || '').toLowerCase();
    const aramaUyuyorMu = kitapAdi.includes(aranan) || yazarAdi.includes(aranan);

    return turUyuyorMu && aramaUyuyorMu;
  });

  // 6. Ek Kural 5: Yükleniyor Durumu
  if (yukleniyor) {
    return (
      <View style={styles.merkezKutu}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.bilgiMetni}>Sesli kitaplar yükleniyor...</Text>
      </View>
    );
  }

  // 7. Ek Kural 5: Hata Durumu ve "Tekrar dene" Düğmesi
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

  // 8. Her Bir Kitap Satırının Görünümü
  const kitapSatiriCiz = ({ item }) => (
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
        {item.primaryGenreName ? (
          <Text style={styles.turEtiketi}>{item.primaryGenreName}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );

  // 9. Ana Liste Ekranı (Üstte Arama + Tür Çipleri, Altta FlatList)
  return (
    <View style={styles.container}>
      {/* Arama Kutusu */}
      <View style={styles.aramaAlani}>
        <TextInput
          style={styles.aramaInput}
          placeholder="Kitap veya yazar ara..."
          placeholderTextColor="#94A3B8"
          value={aramaMetni}
          onChangeText={setAramaMetni}
        />
      </View>

      {/* Yatay Kaydırılabilir Tür Filtre Çipleri */}
      <View style={styles.cipKapsayici}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cipListe}>
          {turler.map((tur) => {
            const aktifMi = seciliTur === tur;
            return (
              <TouchableOpacity
                key={tur}
                style={[styles.cip, aktifMi && styles.aktifCip]}
                onPress={() => setSeciliTur(tur)}
              >
                <Text style={[styles.cipMetin, aktifMi && styles.aktifCipMetin]}>
                  {tur}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Süzülmüş Kitap Listesi */}
      <FlatList
        data={filtrelenmisKitaplar}
        keyExtractor={(item) => item.collectionId.toString()}
        renderItem={kitapSatiriCiz}
        contentContainerStyle={styles.listeIcerik}
        ListEmptyComponent={
          <Text style={styles.bosSonucMetni}>
            Aramanıza uygun sesli kitap bulunamadı.
          </Text>
        }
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
  aramaAlani: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  aramaInput: {
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0F172A',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cipKapsayici: {
    backgroundColor: '#FFFFFF',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  cipListe: {
    paddingHorizontal: 12,
    gap: 8,
  },
  cip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  aktifCip: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  cipMetin: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  aktifCipMetin: {
    color: '#FFFFFF',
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
    marginBottom: 4,
  },
  turEtiketi: {
    alignSelf: 'flex-start',
    fontSize: 11,
    color: '#2563EB',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: 'hidden',
  },
  bosSonucMetni: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
    color: '#64748B',
  },
});