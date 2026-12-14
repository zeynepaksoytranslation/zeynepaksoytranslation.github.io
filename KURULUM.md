# Siteyi GitHub Pages'te yayınlama (ücretsiz)

Toplam süre: ~10 dakika. Site, yükledikten 1–2 dakika sonra yayında olur.

## 0) (İsteğe bağlı) Kullanıcı adını güzelleştirmek
Site adresi **kullaniciadi.github.io** olur. `zeynepaksoy.github.io` gibi bir adres istiyorsanız ÖNCE kullanıcı adını değiştirin:
GitHub → sağ üstte profil resmi → **Settings** → soldan **Account** → **Change username** → `zeynepaksoy` (alınmışsa `zeynep-aksoy`, `zeynepaksoytr` vb.).
Hesap yeni olduğu için değiştirmenin hiçbir sakıncası yok. Aşağıda `KULLANICIADI` yazan her yere son hâlini yazın.

## 1) Depoyu (repository) oluşturun
1. github.com'a giriş yapın → sağ üstte **+** → **New repository**.
2. **Repository name**: tam olarak `KULLANICIADI.github.io` (örn. `zeynepaksoy.github.io`).
3. **Public** seçili olsun. **Add a README file** kutusunu işaretleyin. → **Create repository**.

## 2) Dosyaları yükleyin
1. `cv-sitesi.zip` dosyasını bilgisayarınızda açın (sağ tık → Tümünü ayıkla).
2. Depo sayfasında **Add file** → **Upload files**.
3. Klasörün **içindekileri** (index.html, style.css, script.js ve **assets** klasörü) sürükleyip bırakın. `index.html` en üst seviyede olmalı, bir klasörün içinde değil.
4. Aşağıda **Commit changes**'e basın.

## 3) Yayını kontrol edin
1. Depoda **Settings** → soldan **Pages**.
2. **Source: Deploy from a branch**, **Branch: main / (root)** → **Save** (çoğu zaman otomatik seçilidir).
3. 1–2 dakika bekleyin, sayfanın üstünde "Your site is live at https://KULLANICIADI.github.io" yazar.
4. Telefonda da açıp kontrol edin.

## Sonradan değişiklik yapmak
Depoda dosyaya tıklayın → kalem simgesi (Edit) → değiştirin → **Commit changes**. 1 dakika içinde siteye yansır.

### Yapılması önerilenler
- **LinkedIn butonu:** `index.html` içinde "LinkedIn" geçen yorum satırını bulun, `<!--` ve `-->` işaretlerini silip `KULLANICI-ADI` kısmına kendi LinkedIn adresinizi yazın. (Rubrik 3.4 ve 4.1 için gerekli.)
- **CAT araçları:** Trados, memoQ, Matecat, Smartcat vb. bir araç kullandıysanız "Araçlar" bölümündeki yorumlu örneği kopyalayıp ekleyin (Rubrik 1.2).
- **Örnek çeviriler:** Portfolyodaki 3 örnek başlangıç olarak hazırlandı. Kendi çevirinizle değiştirmeniz veya en azından gözden geçirmeniz önerilir.
- **CV PDF'i:** `assets/Zeynep_Aksoy_CV.pdf` referansların telefon/e-posta bilgilerini içerir. Herkese açık sitede istemiyorsanız referanssız bir PDF ile değiştirin (aynı adla yükleyin).

## Alternatif: Netlify (en hızlı yol, hesapla 2 dakika)
1. https://app.netlify.com/drop adresine gidin (ücretsiz hesap açın).
2. Ayıklanmış **cv-sitesi** klasörünü sayfaya sürükleyin. Site anında yayında olur.
3. **Site configuration → Change site name** → `zeynepaksoy` → adres: `zeynepaksoy.netlify.app`.

## Sonra: .me alan adı bağlamak (GitHub Student Pack / Namecheap)
1. Namecheap'te Student Pack ile `zeynepaksoy.me` alın.
2. GitHub deposunda **Settings → Pages → Custom domain** kutusuna `zeynepaksoy.me` yazıp **Save** (bu, depoya otomatik `CNAME` dosyası ekler).
3. Namecheap → Domain List → **Manage** → **Advanced DNS**, şu kayıtları ekleyin:
   - A Record, Host `@` → `185.199.108.153`
   - A Record, Host `@` → `185.199.109.153`
   - A Record, Host `@` → `185.199.110.153`
   - A Record, Host `@` → `185.199.111.153`
   - CNAME Record, Host `www` → `KULLANICIADI.github.io.`
4. DNS'in yayılması birkaç saat sürebilir. Sonra Pages sayfasında **Enforce HTTPS** kutusunu işaretleyin.
