# Irondoku gizlilik politikası

Irondoku oyununun gizlilik politikası sitesi. GitHub Pages ile yayımlanır:

- İngilizce: https://biyonik.github.io/irondoku-privacy/
- Türkçe: https://biyonik.github.io/irondoku-privacy/tr/

Derleme adımı ve bağımlılık yoktur. Dosyalar olduğu gibi yayımlanır.

## Dosyalar

| Dosya | İçeriği |
|---|---|
| `index.html` | İngilizce metin |
| `tr/index.html` | Türkçe metin |
| `404.html` | Bulunamayan adresler için iki dilli sayfa |
| `assets/style.css` | Görünüm: koyu tema, açık tema, telefon ve kâğıt çıktısı |
| `assets/contents.js` | İsteğe bağlı kolaylık: içindekilerde okunan bölümü işaretler, dil değişince aynı bölümde kalır |
| `assets/fonts/` | Yazı tipleri ve lisansları |
| `assets/img/` | Simge, ocak çizimi ve paylaşım görselleri |
| `sitemap.xml`, `robots.txt` | Arama motorları için |

## Metni değiştirmek

1. İki HTML dosyasını birlikte değiştirin. Bölüm sayısı, sırası ve `id` değerleri iki dilde aynı olmalı.
2. `id` değerlerini (`ads`, `rights`, `deletion` gibi) değiştirmeyin; başka yerlerdeki bağlantılar bunlara gider.
3. Bölüm ekler ya da çıkarırsanız her dosyada iki içindekiler listesini (`toc` ve `toc-small`), başlık numaralarını ve metindeki “bölüm 9” gibi göndermeleri de güncelleyin.
4. Sayfanın başındaki sürüm numarasını ve yürürlük tarihini değiştirin. Tarih iki yerde yazar: `datetime="2026-12-24"` ve görünen metin.
5. `sitemap.xml` içindeki `lastmod` tarihlerini güncelleyin.
6. Değişikliği açıklayan bir commit iletisi yazın. Politika, eski sürümler için bu deponun geçmişine bağlantı verir; geçmişi silmeyin.

Küçük bir yazım düzeltmesi için sürümü artırmak gerekmez. Yeni bir veri, yeni bir amaç ya da yeni bir alıcı eklenirse sürümü artırın ve değişikliği oyun bu veriyi işlemeye başlamadan önce yayımlayın.

## Metnin dayandığı ayarlar

Politika aşağıdakilerin doğru olduğunu söyler. Oyun mağazaya çıkmadan önce hepsini denetleyin; biri farklıysa ya ayarı ya da metni düzeltin.

- Kullanım istatistikleri ve çökme raporları Android bildiriminde (`AndroidManifest.xml`) kapalı gelir. Yalnızca oyuncu oyunun içinde ikisini birlikte onaylarsa açılır. Reklam izin formundaki yanıt bunun yerine geçmez.
- Ayarlar ekranında ikisini birlikte kapatan bir anahtar ve bu politikaya giden bir bağlantı vardır.
- Google Analytics’te iki saklama süresi de (kullanıcı ve etkinlik verileri) 2 aydır. “Yeni etkinlikte sıfırla” seçeneğini kapalı tutun.
- AdMob’da, izin formu gerektiren bölgeler için gizlilik iletisi yayımlanmıştır.
- Android yedeklemesi açıktır. `android:allowBackup="false"` yapılırsa 1., 3., 7., 11. ve 15. bölümlerdeki yedek açıklamaları çıkarılmalıdır.
- 5. bölümdeki olay listesi, oyunun gerçekten gönderdiği olaylarla aynıdır.

## Ne zaman güncellenmeli

- Oyuna yeni bir reklam, istatistik ya da başka bir üçüncü taraf hizmeti eklendiğinde
- Ayarlar ekranındaki bir düğmenin adı değiştiğinde (9. ve 15. bölümler)
- iOS sürümü çıkmadan önce
- İletişim adresi değiştiğinde (adres iki dosyada da birkaç yerde geçer)

## Bilgisayarda görmek

```
python -m http.server 8000
```

Ardından http://localhost:8000/ adresini açın. `404.html` dosyasındaki bağlantılar GitHub Pages adresine göre yazıldığı için yerelde çalışmaz.

## Yayın

Depo ayarlarında Settings > Pages > Build and deployment bölümünde “Deploy from a branch”, dal olarak `main`, klasör olarak `/ (root)` seçilir. Dalın adı farklıysa o dal seçilir.

`robots.txt` yalnızca bir alan adının kökünden okunur. Site alt klasörde durduğu sürece arama motorları bu dosyaya bakmaz; ileride özel alan adı bağlanırsa işe yarar. Özel alan adı bağlanırsa HTML dosyalarındaki, `404.html` ve `sitemap.xml` içindeki `biyonik.github.io/irondoku-privacy` adresleri de değiştirilmelidir.

## Haklar

Metinler, Irondoku adı ve çizimler Ahmet Altun’a aittir; bunlar için bir kullanım lisansı verilmez. Yazı tipleri SIL Open Font License 1.1 ile dağıtılır, metinleri `assets/fonts/` klasöründedir.
