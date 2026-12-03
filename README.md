# Veresiye Defteri (Sekreter)

Dükkan için veresiye ve borç defteri. Sesli komut destekler ("Hey Sekreter").

- Giriş: "Kayıt ol" / "Zaten kullanıcıyım" → Gmail ile bağlan (Firebase Authentication).
- Kayıtlar Firebase Firestore'da, her kullanıcının kendi alanında tutulur: `veresiye/{uid}/people`, `veresiye/{uid}/entries`. Bu depoda müşteri bilgisi yoktur.
- Sesli komut için telefonda Chrome kullanın.

## Ayetler

Ana sayfadaki ayetler `ayetler.json` dosyasından gelir: Kur'an-ı Kerim Türkçe meali, [quranenc.com](https://quranenc.com) çevirisi, [quran-json](https://github.com/risan/quran-json) paketi üzerinden (CC BY-SA 4.0).

## Önizleme (deneme verisiyle)

`python3 tools/onizleme-yap.py cikis.html` komutu, `index.html` içindeki Firebase/giriş bölümünü (`VERI:BASLA` … `VERI:BITIS`) `tools/onizleme-veri.js` içindeki uydurma deneme verisiyle değiştirir. Önizlemede gerçek kayıt yoktur, değişiklikler kaydedilmez.
