# Sosyete Pazarı – bağımsız site

Dosyalar: `index.html` (müşteri sitesi), `admin.html` (yönetim), `data/site.json` (ürün/kampanya verisi), `images/` (fotoğraflar).

## Kurulum (bir kez, ~20 dk)
1. github.com'da hesap aç → New repository → adı `sosyetepazari`, **Public**.
2. Bu klasördeki tüm dosyaları depoya yükle (Add file → Upload files).
3. Depo → Settings → Pages → Branch: `main` / root → Save. Site `kullanici.github.io/sosyetepazari` adresinde açılır.
4. Alan adı al (sosyetepazari38.com). Pages → Custom domain'e yaz; alan adı sağlayıcında DNS'e GitHub'ın gösterdiği kayıtları gir. "Enforce HTTPS"i aç.
5. Yönetim anahtarı: GitHub → Settings → Developer settings → Personal access tokens → Fine-grained → bu depoya sadece **Contents: Read and write** izni ver → anahtarı kopyala.
6. `alanadin.com/admin.html` aç → depo (`kullanici/sosyetepazari`) + anahtarı gir.

## Günlük kullanım
admin.html → ürün/fotoğraf/kampanya düzenle → **Kaydet** → 1-2 dk içinde site güncellenir.

## İstatistik
analytics.google.com'da bir mülk aç, `G-` ile başlayan ölçüm kimliğini Ayarlar'daki Google Analytics alanına yaz.
Sitede ürün tıklamaları ve kampanya tıklamaları olay olarak gönderilir.

## Güvenlik
Anahtarı kimseyle paylaşma. Sızarsa GitHub'dan sil, yenisini oluştur.

## Sürüm notu (Aşama 1 – mobil)
Mobil ana sayfa hazır: duyuru bandı, hero, kategoriler, kampanyalar (tarihi biten otomatik kalkar), çok tercih edilenler, yeni gelenler,
tüm ürünler (kategori/indirim/fiyat sıralama), arama, ürün penceresi (beden/renk/stok/WhatsApp), Instagram, mağaza bilgisi, footer.
Henüz YOK (sonraki aşamalar): masaüstü tasarımı, ayrı kategori ve ürün sayfaları (/kadin-giyim gibi), beden/renk filtresi,
e-posta+şifreli yönetim, sepet ve online ödeme. Gizlilik politikası ve kullanım koşulları sayfaları da yazılınca eklenecek.
Yönetim sayfasında yeni alanlar: kategori listesi, beden, renk, stok durumu, Yeni/Çok tercih edilen işareti, kampanya tarihleri, çoklu duyuru.

## Sepet
Ürün penceresinden Sepete ekle → sağ üstteki sepet ikonu → WhatsApp veya Instagram DM ile sipariş mesajı (ürün, beden, renk, adet, toplam, not). Ödeme sitede alınmaz; sepet müşterinin telefonunda saklanır. Instagram DM'e metin otomatik yazılamadığı için mesaj panoya kopyalanır, müşteri yapıştırır.

## Ürün düzeni (renk / beden / fotoğraf)
Yönetim → Ürünler → ürünü aç:
1. Ad, kategori, fiyat, açıklama.
2. "Tüm bedenler": hazır düğmelerle (S–XXL, pantolon 28–38, ayakkabı 36–45…) veya elle gir.
3. "+ Renk ekle": her renk için ad, o rengin fotoğrafları (birden fazla) ve o renkte bulunan bedenler. Tükenen bedeni o rengin listesinden çıkar; sitede üstü çizili görünür.
4. Aynı modelin yeni rengi için "Ürünü kopyala" ile hızlıca çoğaltabilirsin.
Müşteri rengi seçince fotoğraflar o renge geçer, sadece o renkte olan bedenler seçilebilir. Sepet ve WhatsApp mesajına renk+beden yazılır.

## Fiyatı olmayan ürünler
Ürünü düzenlerken "Fiyat yok" kutusunu işaretlersen ürün sitede "Fiyat için sorun" yazarak görünür; müşteri sepete ekleyemez, WhatsApp'tan fiyat sorar. Fiyatı girince kutuyu kaldır. Fiyat 0 ve kutu işaretsizse ürün sitede gizli kalır (taslak).

## Fotoğraf tam ekran
Ürün sayfasındaki fotoğrafa dokununca tam ekran açılır; sağa-sola kaydırınca diğer fotoğraflara geçer, tekrar dokununca yakınlaşır (yakınlaşmışken parmakla gezilir). Sağ üstteki ✕ ile kapanır.

## Stok, istek listesi, favoriler, benzer ürünler
- Stok: yönetim → ürün → her rengin "stok" alanına beden:adet yaz (örn. S:3,M:5,L,XL:0). 0 veya listede olmayan beden tükendi görünür; 1-3 adet "Son N adet" yazar. Bedeni olmayan ürünlerde rengin "Stok adedi" alanı kullanılır; "Hepsi tükendi" seçeneği tüm ürünü kapatır.
- Tükenen seçenekte müşteri "GELİNCE HABER VER"e basar: istek listesine eklenir ve WhatsApp'ta sana hazır mesaj açılır (ürün/renk/beden yazılı). Bildirimin sana ulaşması için müşterinin mesajı göndermesi gerekir. Müşteri "Favorilerim" sayfasında isteklerini görür; stok girince "Stoğa girdi!" yazar.
- Favoriler (♡) müşterinin telefonunda saklanır. Ürün sayfasının altında aynı kategoriden "Benzer ürünler" çıkar.

## Kapak ve Haftanın Ürünleri
Ana sayfa kapağı fotoğraflı, kendiliğinden kayan slayttır (fotoğraflar "Haftanın ürünü" işaretli ürünlerden alınır). Altındaki "Haftanın Ürünleri" okla kaydırılır. Yönetim → ürün → "Haftanın ürünü" kutusuyla seçersin.

## Üst duyuru çubuğu ve ücretsiz kargo
Yönetim → Ayarlar → "Üst duyuru çubuğu": mesajları tek tek ekle/sil, değişme süresini (sn) ayarla. "Ücretsiz kargo sınırı" (varsayılan 2500 ₺) sepette "Kargo bedava için X ₺ daha ekleyin" / "✓ Kargo bedava!" yazar; sipariş mesajına da eklenir. 0 yazarsan kalkar.

## Ürün linki
Her ürünün adresi: siteadin.com/?urun=urun-adi (ör. ?urun=baklava-desenli-kazak). Yönetim → ürün → "Ürün linki" kutusundan kopyala, Instagram hikâyesine/reklama/WhatsApp'a yapıştır; müşteri doğrudan o ürünün sayfasına düşer. Ürün sayfasındaki ↗ düğmesi müşterinin ürünü paylaşmasını sağlar. Link kopyalanınca ürüne sabit kod verilir, sonradan adı değişse de link çalışmaya devam eder (Kaydet'e basmayı unutma). Not: WhatsApp/Instagram'da link önizlemesi (resim/başlık) her üründe sitenin genel görünümüdür.

## Link önizlemesi (ürün fotoğrafı + ad + fiyat)
Ürün linki artık siteadin.com/u/urun-adi/ biçiminde. WhatsApp/Instagram'a atınca ürünün fotoğrafı, adı ve fiyatı önizlemede çıkar; müşteri linke tıklayınca ürün sayfasına yönlenir (eski ?urun=... linkleri de çalışır).
Bu sayfalar yönetim sayfasından Kaydet'e basınca OTOMATİK oluşur (sadece değişen ürünler güncellenir). İlk kurulumdan sonra Yönetim → Ayarlar → "Tüm ürün link sayfalarını yeniden oluştur" düğmesine bir kez bas (alan adını değiştirirsen de bas).
Not: Link önizlemesi için fotoğraflar GitHub deposundaki images klasöründe olmalı (yönetim sayfasından yüklenenler zaten oraya gider). WhatsApp önizlemeyi önbelleğe alır; link daha önce paylaşıldıysa yenilenmesi biraz sürebilir.

## Beden tablosu, filtre, geri sayım, sayfalar, masaüstü
- Yönetim → Ayarlar: genel beden tablosu (ürüne özel tabloyu ürün formundan girersin), İade/Gizlilik/Kullanım koşulları metinleri (TASLAKTIR, kendi koşullarına göre düzenle; boşsa link çıkmaz), Instagram kapakları.
- Kategori sayfasında Beden ve Renk filtresi vardır. Kampanya kartında bitiş tarihine göre "Son N gün" yazar.
- Masaüstünde (900px+) üstte kategori menüsü ve ürün sayfasında iki sütun düzeni vardır (temel masaüstü).

## Sipariş formu (Google Sheets + e-posta)
1. Google Drive'da yeni bir Google E-Tablo aç → Uzantılar → Apps Script.
2. Aşağıdaki kodu yapıştır, Kaydet:

function doPost(e){
  var d=JSON.parse(e.postData.contents);
  var ss=SpreadsheetApp.getActiveSpreadsheet();
  var sh=ss.getSheetByName("Siparişler")||ss.insertSheet("Siparişler");
  sh.appendRow([new Date(),d.type,d.name,d.phone,d.note,d.items,d.total]);
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(),"Yeni "+d.type+": "+d.name,JSON.stringify(d,null,2));
  return ContentService.createTextOutput("ok");
}

3. Dağıt → Yeni dağıtım → Tür: Web uygulaması → Çalıştıran: Ben → Erişim: Herkes → Dağıt (izinleri onayla).
4. Çıkan "Web uygulaması URL'si"ni Yönetim → Ayarlar → "Sipariş formu adresi"ne yapıştır, Kaydet.
Sepette "SİPARİŞİ GÖNDER" formu çıkar; sipariş tabloya düşer ve sana e-posta gelir. "Gelince haber ver" istekleri de (müşteri bir kez telefonunu yazdıysa) aynı tabloya düşer.
Not: Sipariş gönderimi tarayıcıdan "gönderildi" sonucunu doğrulayamaz; ilk kurulumda kendin deneme siparişi verip tabloya düştüğünü kontrol et.

## Ücretsiz canlıya alma: Cloudflare Pages
1. GitHub'da depo aç (adı sosyetepazari), zip'in İÇİNDEKİ dosyaları yükle (index.html deponun kökünde olsun).
2. dash.cloudflare.com → ücretsiz hesap aç → Workers & Pages → Create → Pages → Connect to Git → depoyu seç.
3. Framework preset: None. Build command: boş. Build output directory: / (kök). Deploy.
4. proje-adi.pages.dev adresinde site açılır.
5. Alan adı: Pages projesi → Custom domains → Set up a custom domain. En kolayı alan adını Cloudflare'e eklemek (ücretsiz plan) ve alan adı sağlayıcında nameserver'ları Cloudflare'in verdiği ikisiyle değiştirmek.
6. Yönetim: siteadin.com/admin.html (GitHub token ile). Yönetim sayfası ara işlemleri "[skip ci]" ile yapar; yalnızca son kayıt bir yayın başlatır, böylece ücretsiz plandaki aylık yayın hakkı (500) boşa harcanmaz.
7. İlk girişte Ayarlar → "Tüm ürün link sayfalarını yeniden oluştur".
