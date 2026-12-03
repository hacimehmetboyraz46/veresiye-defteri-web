# Veresiye Defteri (Sekreter)

Dükkan için veresiye ve borç defteri. Sesli komut destekler ("Hey Sekreter").

- Giriş: "Kayıt ol" / "Zaten kullanıcıyım" → Gmail ile bağlan (Firebase Authentication).
- Kayıtlar Firebase Firestore'da, her kullanıcının kendi alanında tutulur: `veresiye/{uid}/people`, `veresiye/{uid}/entries`. Bu depoda müşteri bilgisi yoktur.
- Sesli komut için telefonda Chrome kullanın.
