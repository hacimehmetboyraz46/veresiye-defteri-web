# Veresiye Defteri (Sekreter)

Elektrikli el aletleri dükkânı için veresiye ve borç defteri. Telefonda eller serbest, sesle kullanılır ("Hey Sekreter").

**Canlı site:** https://hacimehmetboyraz46.github.io/veresiye-defteri-web/ (GitHub Pages, `main` dalı). Depo adını değiştirirseniz bu adres de değişir.

## Neler yapar
- Müşterilere veresiye yazma ve tahsilat, kendi borçlarım (alacaklılar), kişi başı hareket geçmişi.
- Sesle: veresiye ekleme/düşme, sesli onay ("onaylıyorum" / "vazgeç"), borç ve toplam sorma, yeni kişi, son işlemi geri alma, "dükkandan ayrılıyorum" hatırlatmaları.
- Rapor: toplam alacak/borç, bu ay, en çok alacaklı müşteriler, uzun süredir ödemeyenler, Excel ve yedek.
- Her gece `yedekler` deposundaki Yedek Robotu hem bu depoyu hem Firebase'deki veresiye kayıtlarını yedekleyip mail atar.

## Giriş ve veri

- Giriş: "Kayıt ol" / "Zaten kullanıcıyım" → Gmail ile bağlan (Firebase Authentication).
- Kayıtlar Firebase Firestore'da, her kullanıcının kendi alanında tutulur: `veresiye/{uid}/people`, `veresiye/{uid}/entries`. Bu depoda müşteri bilgisi yoktur.
- Sesli komut için telefonda Chrome kullanın.

## Ayetler

Ana sayfadaki ayetler `ayetler.json` dosyasından gelir: Kur'an-ı Kerim Türkçe meali, [quranenc.com](https://quranenc.com) çevirisi, [quran-json](https://github.com/risan/quran-json) paketi üzerinden (CC BY-SA 4.0).

## Önizleme (deneme verisiyle)

`python3 tools/onizleme-yap.py cikis.html` komutu, `index.html` içindeki Firebase/giriş bölümünü (`VERI:BASLA` … `VERI:BITIS`) `tools/onizleme-veri.js` içindeki uydurma deneme verisiyle değiştirir. Önizlemede gerçek kayıt yoktur, değişiklikler kaydedilmez.
