# Gökhan ÜZEN — Kişisel Site

Modern, koyu temalı, tek tıkla ulaşılabilir kişisel kartvizit sitesi.
GitHub Pages üzerinde ücretsiz yayınlanır.

---

## 📁 Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sitenin ana sayfası |
| `style.css` | Tasarım (renkler, düzen) |
| `app.js` | Sitenin çalışma mantığı |
| `content.js` | **TÜM BİLGİLERİN BURADA** — isim, linkler, renkler |
| `editor.html` | **Görsel düzenleyici** — kod bilmeden değişiklik yap |
| `README.md` | Bu dosya |

---

## 🚀 Yayınlama (ilk seferde bir kez)

### 1. GitHub'da depo oluştur

1. [github.com/new](https://github.com/new) adresine git
2. **Repository name** alanına şunu yaz: `gokhanuzen.github.io`
3. **Public** seçili olsun
4. **Create repository** de

### 2. Dosyaları yükle

Depo sayfasında:

1. **Add file → Upload files** tıkla
2. Bu klasördeki 6 dosyayı sürükle bırak:
   `index.html`, `style.css`, `app.js`, `content.js`, `editor.html`, `README.md`
3. **Commit changes** de

### 3. GitHub Pages'i aç

1. Depo sayfasında **Settings** sekmesi
2. Sol menüden **Pages**
3. **Branch** altında `main` seç, **Save** de
4. 1-2 dakika bekle

✅ **Site adresin:** `https://gokhanuzen.github.io`

---

## ✏️ Siteyi Düzenleme

### Yol 1 — Görsel Düzenleyici (önerilen)

Sitenin sağ alt köşesindeki ✏️ düğmesine bas
veya adresine `?edit` ekle:

```
https://gokhanuzen.github.io/?edit
```

Karşına çıkan panelden:

- **Profil** — isim, ünvan, tanıtım, fotoğraf, rozetler
- **Bağlantılar** — link ekle/sil/sürükle bırak ile sırala
- **Bölümler** — grup adlarını düzenle
- **Görünüm** — renkleri değiştir
- **İçerik** — YouTube ve blog ayarları

Sağdaki **Canlı Önizleme** her değişikliği anında gösterir.

**Kaydetmek için iki yol var:**

| Yol | Nasıl |
|---|---|
| **Basit** | `⬇ Dosyayı İndir` → çıkan `content.js` dosyasını GitHub deposuna sürükle |
| **Tek tık** | GitHub token gir → `⚡ GitHub'a Doğrudan Kaydet` |

> **Token oluşturma:** [github.com/settings/tokens/new](https://github.com/settings/tokens/new)
> → **repo** izni işaretleyip **Generate token** de.
> Token yalnızca senin tarayıcında saklanır.

### Yol 2 — Doğrudan dosya

`content.js` dosyasını herhangi bir metin editörüyle aç,
değişiklikleri yap, kaydet, GitHub'a yükle.

---

## ➕ Yeni sosyal medya / mağaza ekleme

1. Düzenleyiciyi aç → **Bağlantılar** sekmesi
2. **+ Yeni Bağlantı Ekle** de
3. İsim, link, bölüm, ikon ve rengi seç
4. Kaydet

**Kullanılabilir ikonlar:**
instagram, x, tiktok, facebook, linkedin, discord, youtube, github,
blogger, redbubble, fiverr, patreon, telegram, whatsapp, pinterest,
spotify, medium, substack, reddit, twitch, behance, dribbble, etsy,
shopify, wordpress, threads, bluesky, snapchat, amazon, mail, globe, store, link

---

## 🔧 Sık yapılan değişiklikler

**Ünvan eklemek:** Düzenleyici → Profil → Ünvan alanına yaz

**Renk değiştirmek:** Düzenleyici → Görünüm → Renk seçici

**Rozet eklemek** (örn. "10K+ Takipçi"):
Düzenleyici → Profil → **+ Rozet Ekle**

**YouTube bölümünü kapatmak:** Düzenleyici → İçerik → işareti kaldır

**Blog bölümünü kapatmak:** Düzenleyici → İçerik → işareti kaldır

---

## ❓ Sorun giderme

**Site açılmıyor?**
→ GitHub repo adının `gokhanuzen.github.io` olduğundan emin ol
→ Settings → Pages → Branch'in `main` olduğundan emin ol

**Değişiklik görünmüyor?**
→ GitHub Pages 1-2 dakikada güncellenir
→ Tarayıcıda `Ctrl + F5` ile sayfayı yenile

**Blog yazıları yüklenmiyor?**
→ `content.js` içindeki `feed` adresinin doğru olduğundan emin ol

**Editör açılmıyor?**
→ `editor.html` dosyasının depoda olduğundan emin ol
