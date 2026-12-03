# Gökhan ÜZEN — Kişisel Site

Modern, koyu temalı, tek tıkla ulaşılabilir kişisel kartvizit sitesi.
GitHub Pages üzerinde ücretsiz yayınlanır.

---

## 📁 Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sitenin ana sayfası |
| `page.html` | Oluşturduğun sayfaların görüntüleyicisi |
| `style.css` | Tasarım (renkler, düzen) |
| `app.js` | Sitenin çalışma mantığı |
| `content.js` | **TÜM BİLGİLERİN BURADA** — isim, linkler, sayfalar, renkler |
| `admin.html` | **Yönetim Paneli** — kod bilmeden tüm düzenlemeler |
| `editor.html` | Eski adres → otomatik olarak paneli açar |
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
2. Bu klasördeki dosyaları sürükle bırak:
   `index.html`, `page.html`, `style.css`, `app.js`, `content.js`, `admin.html`, `editor.html`, `README.md`
3. **Commit changes** de

### 3. GitHub Pages'i aç

1. Depo sayfasında **Settings** sekmesi
2. Sol menüden **Pages**
3. **Branch** altında `main` seç, **Save** de
4. 1-2 dakika bekle

✅ **Site adresin:** `https://gokhanuzen.github.io`

---

## 🎛 Yönetim Paneli

Sitenin sağ alt köşesindeki ✏️ düğmesine bas
veya adresine `?edit` ekle:

```
https://gokhanuzen.github.io/?edit
```

Doğrudan panel adresi: `https://gokhanuzen.github.io/admin.html`

### 🔐 Panel Şifresi

Panele girerken şifre sorulur. **Şifre:`Uzen#Panel2026`**

- Şifre yalnızca senin tarayıcında 12 saat geçerli oturum tutar
- **Çıkış** düğmesine basınca veya tarayıcıyı kapatınca kilit geri gelir
- 5 kez yanlış şifre yazarsan **60 saniye** kilitlenir
- Şifre hiçbir dosyaya yazılmadı; sadece karma (hash) var — kaynak kodu görseler bile şifre öğrenilemez

**Şifreyi unutursan / değiştirmek istersen:** GitHub hesabınla deposa girip
`admin.html` dosyasındaki `LOCK` bloğundaki `hash` değerini yeniden üretmen gerekir
(PBKDF2 ile). Bu işlemi bilmiyorsan depodaki `admin.html`'i bana tekrar göster,
yeni hash'i üreteyim.

### Sekmeler

| Sekme | Ne yaparsın |
|---|---|
| 👤 **Profil** | İsim, ünvan, tanıtım, fotoğraf, rozetler |
| 🔗 **Bağlantılar** | Link ekle/sil/sırala, ikon ve renk seç |
| 📄 **Sayfalar** | **Yeni sayfa oluştur ve düzenle** |
| 🗂 **Bölümler** | Grup adlarını düzenle |
| 🎨 **Görünüm** | Renkler, alt bilgi |
| 📝 **İçerik** | YouTube ve blog ayarları |

Sağdaki **Canlı Önizleme** her değişikliği anında gösterir.
**🌐 Ana Sayfa** ve **📄 Sayfa** düğmeleriyle önizlemeyi değiştirebilirsin.

---

## 📄 Sayfa Ekleme (3 adım)

1. Panele gir → **📄 Sayfalar** sekmesi → **+ Yeni Sayfa Oluştur**
2. Başlığı yaz (adres otomatik oluşur), içeriğini yaz, sağdan önizle
3. **✓ Sayfayı Bitir** de, sonra en alttaki **💾 Kaydet**

**İçerik yazarken kullanabileceğin ipuçları:**

```
# Bölüm Başlığı        → büyük başlık
## Alt Başlık          → küçük başlık
**kalın**              → kalın metin
- madde                → liste satırı
> alıntı               → alıntı kutusu
[metin](bağlantı)      → tıklanabilir bağlantı
![açıklama](görsel)    → görsel ekle
```

Paneldeki **Başlık, Kalın, Liste** düğmeleri bunu senin yerine yazar.

> Oluşturduğun sayfa ana sayfada kart olarak görünür ve
> `site adresi/page.html?p=adres` ile açılır.
> Kartı gizlemek istersen "Ana sayfada kart olarak göster" işaretini kaldır.

---

## 💾 Kaydetme — iki yol

| Yol | Nasıl |
|---|---|
| **Basit** | `⬇ Dosyayı İndir` → çıkan `content.js` dosyasını GitHub deposuna sürükle |
| **Tek tık** | GitHub token gir → `⚡ GitHub'a Doğrudan Kaydet` |

> **Token oluşturma:** [github.com/settings/tokens/new](https://github.com/settings/tokens/new)
> → **repo** izni işaretleyip **Generate token** de.
> Token yalnızca senin tarayıcında saklanır. İşin bitince silebilirsin.

Kaydettikten sonra site 1-2 dakika içinde güncellenir.

---

## 🔧 Sık yapılan değişiklikler

**Ünvan eklemek:** Panel → Profil → Ünvan alanına yaz

**Renk değiştirmek:** Panel → Görünüm → Renk seçici

**Rozet eklemek** (örn. "10K+ Takipçi"):
Panel → Profil → **+ Rozet Ekle**

**Yeni sosyal medya / mağaza ekleme:**
Panel → Bağlantılar → **+ Yeni Bağlantı Ekle**

**YouTube / blog bölümünü kapatmak:** Panel → İçerik → işareti kaldır

---

## ❓ Sorun giderme

**Site açılmıyor?**
→ GitHub repo adının `gokhanuzen.github.io` olduğundan emin ol
→ Settings → Pages → Branch'in `main` olduğundan emin ol

**Değişiklik görünmüyor?**
→ GitHub Pages 1-2 dakikada güncellenir
→ Tarayıcıda `Ctrl + F5` ile sayfayı yenile

**Sayfa "bulunamadı" gösteriyor?**
→ Önce panelde **💾 Kaydet** ettiğinden emin ol
→ Sayfa adresinin panelde yazan `page.html?p=…` ile aynı olduğundan emin ol

**Blog yazıları yüklenmiyor?**
→ `content.js` içindeki `feed` adresinin doğru olduğundan emin ol

**Panel açılmıyor?**
→ `admin.html` dosyasının depoda olduğundan emin ol
