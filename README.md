# Masal Köşesi — Çocuk Sesli Kitapları Mobil Uygulaması

**Ders:** BSM 447 – Mobil Uygulama Geliştirme  
**Öğrenci:** Fatma Tekinmez  
**Öğrenci No:** b231210034  
**GitHub Deposu:** https://github.com/FatmaTekinmez/bsm447-odev-b231210034.git  
**Uygulama Adı:** Masal Köşesi  
**Konu ve Varyant:** K27: Podcast ve Sesli Kitap  iTunes Search • d) Çocuk sesli kitapları  
**Ek Görev:** 5) Yükleniyor ve hata ekranı  
---

## 1. Proje Hakkında
**Masal Köşesi**, çocuklara yönelik sesli kitapları (audiobook) iTunes Search API üzerinden canlı olarak listeleyen, kategoriye ve anahtar kelimeye göre filtreleme imkânı sunan ve seçilen kitapları cihaz hafızasında kalıcı olarak saklayan React Native (Expo) tabanlı bir mobil uygulamadır.

---

## 2. Temel Özellikler
* **Canlı API Entegrasyonu:** iTunes Search API (`https://itunes.apple.com/search?term=children&entity=audiobook&limit=25`) üzerinden güncel çocuk sesli kitap verilerinin `fetch` ve `useEffect` ile çekilmesi.
* **Anlık Arama ve Tür Filtreleme:** Kitap adı veya yazar adına göre büyük/küçük harfe duyarsız arama ve `primaryGenreName` alanından dinamik oluşturulan kategori çipleri ile filtreleme.
* **Çift Katmanlı Navigasyon:** Alt sekme çubuğu (`Bottom Tab`: *Liste* ve *Kaydedilenler*) ile yığın navigasyonunun (`Stack`: *Liste → Detay*) birlikte kullanılması.
* **Detay Ekranı ve Dış Bağlantı:** Bulanıklaştırılmış kapak görseli arka planı, tür, bölüm sayısı, *"x gün önce"* formatında dinamik yayın tarihi hesabı ve `Linking.openURL` ile Apple Podcasts üzerinde açma özelliği.
* **Kalıcı Veri Saklama (`AsyncStorage`):** Detay ekranından kitap kaydetme/çıkarma ve uygulama kapatılıp yeniden açılsa dahi kayıtların *Kaydedilenler* sekmesinde korunması.
* **Yükleniyor ve Hata Yönetimi:** Veri çekme sırasında `ActivityIndicator` animasyonu, internet bağlantısı kesildiğinde kullanıcı dostu hata mesajı ve *"Tekrar dene"* butonu.

---

## 3. Kullanılan Teknolojiler ve Paketler
* **React Native & Expo**
* **React Navigation** (`@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`)
* **AsyncStorage** (`@react-native-async-storage/async-storage`)
* **Expo Vector Icons** (`@expo/vector-icons`)
* **EAS Build** (Android `.apk` derleme ve dağıtım)

---

## 4. Ekran Görüntüleri

### Liste, Arama ve Tür Filtreleme Ekranı
![Liste Ekranı](./screenshots/liste_ekrani.png)

### Kitap Detay ve Kaydetme Ekranı
![Detay Ekranı](./screenshots/detay_ekrani.png)

### Kaydedilenler (Kalıcı Hafıza) Ekranı
![Kaydedilenler Ekranı](./screenshots/kaydedilenler_ekrani.png)

---

## 5. Bağlantılar

- **APK:** https://expo.dev/accounts/ftekinmez/projects/masal-kosesi/builds/82858b61-7402-4a7d-925d-f3b264a74ec2
- **Ekran Kaydı:** https://drive.google.com/file/d/1jv4_704DGxjz3MlUR7jLdJ24KeGDGaXU/view?usp=sharing

---

## 6. Kurulum ve Çalıştırma

```bash
cd mobil0dev
npm install
npx expo start
```

