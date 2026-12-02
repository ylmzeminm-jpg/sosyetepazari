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

## Yönetim sayfası hata kodları
401: anahtar geçersiz/süresi dolmuş → yeni fine-grained anahtar (Contents: Read and write, sadece bu depo), Çıkış yap → tekrar gir. 403: yazma izni yok. 404: depo adı/dal (main) yanlış. 409/422: sayfayı yenile.

## Sipariş + İSTATİSTİK için Apps Script (bu kod yukarıdaki eski kodun YERİNE geçer)
Apps Script'te tüm kodu silip şunu yapıştır. "BURAYA-GIZLI-SIFRE" yerine kendi şifreni yaz (yönetim sayfasında aynısını gireceksin):

var KEY="BURAYA-GIZLI-SIFRE";
var TZ="Europe/Istanbul";
function doPost(e){
  var d=JSON.parse(e.postData.contents),ss=SpreadsheetApp.getActiveSpreadsheet();
  if(d.type=="event"){
    var sh=ss.getSheetByName("Olaylar")||ss.insertSheet("Olaylar");
    sh.appendRow([Utilities.formatDate(new Date(),TZ,"yyyy-MM-dd"),d.e,d.id,d.name,d.dev]);
    return ContentService.createTextOutput("ok");
  }
  var s2=ss.getSheetByName("Siparişler")||ss.insertSheet("Siparişler");
  s2.appendRow([new Date(),d.type,d.name,d.phone,d.note,d.items,d.total]);
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(),"Yeni "+d.type+": "+d.name,JSON.stringify(d,null,2));
  return ContentService.createTextOutput("ok");
}
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function doGet(e){
  if(!e.parameter||e.parameter.action!="stats"||e.parameter.key!=KEY)return out({error:"yetkisiz"});
  var days=Number(e.parameter.days)||14,sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Olaylar");
  var from=Utilities.formatDate(new Date(Date.now()-(days-1)*86400000),TZ,"yyyy-MM-dd");
  var dv={},P={},list=[];
  for(var i=0;i<days;i++){list.push(Utilities.formatDate(new Date(Date.now()-(days-1-i)*86400000),TZ,"yyyy-MM-dd"));}
  if(sh&&sh.getLastRow()>1){
    var last=sh.getLastRow(),n=Math.min(last-1,30000),rows=sh.getRange(last-n+1,1,n,5).getValues();
    rows.forEach(function(r){
      var day=r[0] instanceof Date?Utilities.formatDate(r[0],TZ,"yyyy-MM-dd"):String(r[0]);
      if(day<from)return;
      if(r[1]=="ziyaret"){(dv[day]=dv[day]||{})[r[4]]=1;return;}
      if(!r[3])return;
      var p=P[r[3]]=P[r[3]]||{id:r[2],name:r[3],click:0,cart:0,fav:0,wa:0};
      if(r[1]=="ürün")p.click++;else if(r[1]=="sepete ekle")p.cart++;else if(r[1]=="favori")p.fav++;else if(r[1]=="whatsapp")p.wa++;
    });
  }
  var prods=Object.keys(P).map(function(k){return P[k];}).sort(function(a,b){return b.click-a.click;}).slice(0,25);
  return out({days:list.map(function(d){return {d:d,v:Object.keys(dv[d]||{}).length};}),prods:prods});
}

Dağıt → Dağıtımları yönet → (kalem) → Sürüm: "Yeni sürüm" → Dağıt. (Yeni kurulumdaysan Dağıt → Yeni dağıtım → Web uygulaması → Çalıştıran: Ben, Erişim: Herkes.)
Sonra Yönetim → Ayarlar → "Sipariş formu adresi"ne web uygulaması URL'sini yapıştır → Kaydet → İstatistik sekmesi → şifre → "İstatistikleri getir".
Sayılanlar: günlük giren kişi (cihaz başına günde 1), ürün tıklaması, sepete ekleme, favori, WhatsApp. Veriler Google E-Tablonda "Olaylar" sayfasında durur. Not: ürün adı değişirse eski ad ayrı satır görünür.

## SUPABASE KURULUMU (yönetim girişi + istatistik + siparişler)
Ürünler ve fotoğraflar yine GitHub'da kalır; Supabase sadece giriş, istatistik, sipariş ve "gelince haber ver" istekleri içindir.
1. supabase.com → ücretsiz hesap → New project (bölge: Frankfurt / eu-central). Proje şifresini kaydet.
2. Authentication → Users → Add user → Create new user: kendi e-postan + şifren (Auto confirm işaretli). Authentication ayarlarında "Allow new users to sign up" (yeni kayıtlara izin ver) seçeneğini KAPAT.
3. SQL Editor → New query → supabase-kurulum.sql dosyasının içeriğini yapıştır → ADMIN@EPOSTA.COM yerine 2. adımdaki e-postanı yaz → Run.
4. Settings → API: "Project URL" ve "anon / publishable" anahtarını kopyala. (service_role anahtarını ASLA kullanma/paylaşma.)
5. Yeni index.html ve admin.html'i GitHub'a yükle (Cloudflare 1 dk içinde yayınlar).
6. İLK KEZ: admin.html → "GitHub anahtarıyla giriş" → depo + GitHub anahtarı → Ayarlar → Supabase adresi + anon anahtarı → Kaydet. (Ayrıca ürün linkleri için "Tüm ürün link sayfalarını yeniden oluştur".)
7. Çıkış yap → admin.html artık e-posta + şifre sorar. İlk girişte GitHub deposu + anahtarı bir kez sorar ve Supabase'de SADECE sana özel saklar (güvenlik kuralıyla başka kimse okuyamaz). GitHub anahtarının süresi dolunca Ayarlar → "GitHub anahtarını güncelle".
8. İstatistik ve Siparişler sekmeleri e-posta ile girince görünür.
Notlar: Ücretsiz Supabase projesi 1 hafta işlem görmezse duraklatılabilir; bu durumda site çalışmaya devam eder (ürünler GitHub'dan gelir) ama o süre istatistik/sipariş kaydedilmez, yönetim girişi de çalışmaz. Supabase panelinden "Restore/Resume" ile açarsın. Düzenli ziyaretçi varsa genelde sorun olmaz; ticari kullanımda Pro plan düşün.
Eski Google Apps Script sipariş/istatistik yöntemi Supabase ayarlanmadıysa yedek olarak çalışmaya devam eder.
