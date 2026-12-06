# Çocuk Sesli Kitapları – BSM447 Dönem Ödevi

 **Öğrenci no**  B231210034 
 **Konu**  K27 · Podcast ve Sesli Kitap 
 **Varyant**  d · Çocuk sesli kitapları 
 **Ek kural**  5 · Yükleniyor ve hata ekranı 
 **Kalıcı veri yöntemi**  AsyncStorage (`@react-native-async-storage/async-storage`) 

## Açıklama
React Native + Expo ile yapılmış üç ekranlı uygulama: **Liste → Detay → Kaydedilenler**.
Veri, uygulama çalışırken iTunes Search API'den çekilir:
`https://itunes.apple.com/search?limit=25&term=children&entity=audiobook`

- **Liste:** `fetch` + `useEffect` ile veri çekilir, `FlatList` ile listelenir. Üstteki arama kutusu büyük/küçük harfe duyarsız süzer. Tür (`primaryGenreName`) çipleriyle liste ayrıca süzülür.
- **Detay:** Büyük kapak (100x100bb → 600x600bb), tür, bölüm sayısı, yayın tarihi ("x gün önce"), Kaydet / Kaydedilenlerden çıkar düğmesi ve Apple Books bağlantısı. Kayıt `route.params` ile gelir.
- **Kaydedilenler:** Kaydedilen kitaplar; uygulama kapatılıp açılsa da AsyncStorage sayesinde yerinde durur.

### Ek kural 5 – Yükleniyor ve hata
Veri gelirken ortada dönen gösterge ve "Yükleniyor…" yazısı görünür. İnternet yokken uygulama çökmez; hata mesajı ve **Tekrar dene** düğmesi çıkar.


## Veri kaynağı
iTunes Search API (Apple).
