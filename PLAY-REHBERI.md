# Dinç Adımlar Ajandası · Google Play'e yükleme rehberi

Bu depo iki şey yayınlar:
- `https://matgeohocaserkan-web.github.io/` → tanıtım sayfası
- `https://matgeohocaserkan-web.github.io/uygulama/` → satılan uygulama (ücretsiz + Pro)

Senin kendi kullandığın ajanda (`/dinc-adimlar-ajandasi/`) ayrıdır; verileri bundan etkilenmez.

## Satış modeli
- İndirme ücretsiz. Ücretsiz sürümde 3 öğrenci; plan, ödeme, ödev, sınav, veli mesajı, müfredat açık.
- **Pro** ile sınırsız öğrenci, Danışmanlık, Sonuç belgeleri, grafikli Gelişim raporu ve PDF.
- Ürün kimlikleri (Play Console'da birebir bu adlarla oluşturulmalı):
  - `pro_yillik` → **Abonelik**, yıllık. Önerilen fiyat: 299 TL / yıl
  - `pro_omur_boyu` → **Uygulama içi ürün** (tek seferlik). Önerilen fiyat: 799 TL
- Fiyatlar uygulamada Play'den otomatik okunur; Play Console'da değiştirmen yeterli.

## Adımlar
1. **Geliştirici hesabı:** play.google.com/console → kişisel hesap, 25 USD, kimlik doğrulaması.
2. **Ödeme profili:** Play Console → Ayarlar → Ödeme profili (ücretli ürün satmak için şart). Vergi için mali müşavire danış.
3. **Android paketi:** pwabuilder.com → adres: `https://matgeohocaserkan-web.github.io/uygulama/` → *Package for stores* → **Android** → *Google Play*:
   - Package ID: `com.dincadimlar.ajanda`
   - App name: `Dinç Adımlar Ajandası`, Short name: `Dinç Adımlar`
   - **Google Play billing** seçeneğini AÇ (Digital Goods API)
   - Signing key: *Create new* → indirdiğin zip'teki **signing.keystore ve şifre dosyasını kaybetme** (güncellemeler için gerekir).
4. **Play Console → Uygulama oluştur** → `.aab` dosyasını *Kapalı test* kanalına yükle.
5. **Doğrulama:** Play Console → Kurulum → *Uygulama imzalama* → "Uygulama imzalama anahtarı sertifikası" SHA-256 değerini kopyala, bana gönder (ya da `.well-known/assetlinks.json` içindeki `PLAY_CONSOLE_UYGULAMA_IMZALAMA_SHA256_BURAYA` yerine yaz). Bu yapılmazsa uygulamanın üstünde adres çubuğu görünür.
6. **Ürünleri oluştur:** Para kazanma → Abonelikler: `pro_yillik`; Uygulama içi ürünler: `pro_omur_boyu`.
7. **Kapalı test:** en az 12 test kullanıcısı (Gmail adresleriyle), 14 gün kesintisiz. Lisans testçisi olarak eklenenler gerçek ödeme yapmadan satın almayı deneyebilir.
8. **Üretime gönder.**

## Mağaza sayfası metinleri
**Uygulama adı (30):** Dinç Adımlar Ajandası

**Kısa açıklama (80):** Özel ders öğretmenleri için ders, ödeme, ödev, sınav ve veli takibi.

**Uzun açıklama:**
Dinç Adımlar Ajandası, özel ders veren öğretmenler ve eğitim danışmanları için hazırlanmış bir ajandadır. Bir matematik öğretmeninin günlük ihtiyaçlarından doğdu.

• Haftalık plan: dersleri takvime yerleştirin, günün derslerini tek bakışta görün.
• Ödemeler ve aylık gelir raporu: kimin ödemesi bekliyor, bu ay ne kazandınız.
• Ödev ve sınav takibi: açık ödevler, yaklaşan sınavlar, deneme sonuç grafikleri.
• Veli mesajları: hatırlatma ve özet mesajlarını WhatsApp ile tek dokunuşta gönderin.
• TYMM lise matematik müfredatı: kazanımlar konu konu hazır.
• Sesli komut, şifreli giriş, yedekleme ve cihazlar arası aktarım.

PRO ile:
• Sınırsız öğrenci (ücretsiz sürümde 3)
• Danışmanlık: hedefler, görüşme notları, deneme eğilimi
• Sonuç belgeleri: karne ve deneme PDF'leri, uygulama içi görüntüleyici
• Grafikli gelişim raporu ve PDF olarak veliyle paylaşım

Gizlilik: Hesap açmanız gerekmez. Öğrenci verileriniz sunucuya gönderilmez, yalnızca cihazınızda saklanır.

**Kategori:** Eğitim · **Gizlilik politikası:** https://matgeohocaserkan-web.github.io/uygulama/gizlilik.html

## Veri güvenliği formu (Play Console)
- Uygulama kullanıcı verisi topluyor veya paylaşıyor mu? → **Hayır** (veriler cihazdan çıkmaz; geliştiriciye gönderilmez).
- Satın alma işlemleri Google Play tarafından yürütülür.
- Hesap oluşturma: Yok. Veri silme: kullanıcı uygulama içinden / uygulamayı kaldırarak siler.

## İçerik derecelendirme
Kategori: Yardımcı program/üretkenlik-eğitim; şiddet, kumar, kullanıcı etkileşimi yok → "Herkes / 3+".

## Hedef kitle
18 yaş ve üzeri (öğretmenler). "Çocuklara yönelik" seçme — bu Aileler politikası yükümlülükleri getirir.

## Mağaza görselleri (`magaza-gorselleri/` klasörü)
| Dosya | Play Console'daki yeri |
|---|---|
| `uygulama-simgesi-512.png` | Uygulama simgesi (512×512) |
| `one-cikan-gorsel-1024x500.jpg` | Öne çıkan grafik (1024×500) |
| `telefon-1…8-*.png` | Telefon ekran görüntüleri (1080×1920, sırayla yükle; Play en fazla 8 kabul eder) |
| `tablet-1…4-*.png` | 7 inç ve 10 inç tablet ekran görüntüleri (1920×1080) |

Ekranlardaki öğrenciler ve öğretmen adı (Elif Kaya) uygulamanın örnek verileridir; gerçek öğrenci bilgisi içermez.
