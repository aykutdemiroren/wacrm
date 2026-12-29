# wacrm — açık kaynak WhatsApp CRM

> Resmi WhatsApp Business API üzerinde çalışan, ücretsiz, MIT lisanslı, kendi sunucunuzda barındırabileceğiniz (self-hosted) WhatsApp® CRM — ortak gelen kutusu, kişiler, satış hunileri, toplu mesajlar ve kodsuz otomasyonlar. Çatallayın (fork), markalayın, barındırın.

**[15 dakikada kurun: kurulum rehberi](https://fabulacrm.tech/docs/getting-started?utm_source=github&utm_medium=readme)**

**Web sitesi ve dokümantasyon: [fabulacrm.tech](https://fabulacrm.tech?utm_source=github&utm_medium=readme)** (eski adıyla wacrm.tech) ·
[Dokümanlar](https://fabulacrm.tech/docs?utm_source=github&utm_medium=readme) ·
[Kommo, Trengo, Chatwoot ve diğerleriyle karşılaştırın](https://fabulacrm.tech/alternatives?utm_source=github&utm_medium=readme) ·
[Rehberler](https://fabulacrm.tech/blog?utm_source=github&utm_medium=readme)

<p align="center">
  <a href="https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST">
    <img src="./.github/assets/hostinger-deploy.png" alt="Node.js uygulamanızı tek tıkla yayınlayın — Hostinger'a dağıtın" width="900">
  </a>
</p>

[![License: MIT](https://img.shields.io/badge/License-MIT-violet.svg)](./LICENSE)
[![CI](https://github.com/ArnasDon/wacrm/actions/workflows/ci.yml/badge.svg)](https://github.com/ArnasDon/wacrm/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase)](https://supabase.com)
[![Stars](https://img.shields.io/github/stars/ArnasDon/wacrm?style=social)](https://github.com/ArnasDon/wacrm/stargazers)
[![Deploy on Hostinger](https://img.shields.io/badge/Deploy_on-Hostinger-673DE6?logo=hostinger&logoColor=white)](https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST)

Bu depo ürünün kendisidir — kendi CRM'inizi çalıştırmak için klonlayın veya çatallayın (fork). Web sitesi, kendi sunucunuzda barındırma (self-host) dokümanları ve karşılaştırma rehberleri [fabulacrm.tech](https://fabulacrm.tech?utm_source=github&utm_medium=readme) adresindedir (Fabula CRM, eski adıyla wacrm.tech).

> **Karıştırılmamalıdır:** WACRM Chrome uzantısı, WACRM Shopify uygulaması veya wacrm.net ile karıştırılmamalıdır. Bunlar benzer isme sahip ayrı ürünlerdir; bu proje fabulacrm.tech adresindeki açık kaynak projedir.

## wacrm karşılaştırması

| | wacrm | Barındırılan WhatsApp CRM'leri (Kommo, Trengo, respond.io, WATI) |
|---|---|---|
| Lisans | MIT, ücretsiz | Özel mülk abonelik |
| Verilerinizin bulunduğu yer | Kendi Supabase projeniz | Sağlayıcının bulutu |
| Kullanıcı başına ücret | Yok | Genellikle kullanıcı başına veya plan kademesine göre |
| WhatsApp bağlantısı | Resmi Business API (Cloud API) | Resmi Business API |
| Genel (Public) API | Dahil | Genellikle üst planlarla sınırlı |

Her rakibin hangi durumlarda daha iyi bir seçenek olduğunu da içeren ayrıntılı ve kaynaklı birebir karşılaştırmalar: [wacrm vs Kommo](https://fabulacrm.tech/blog/wacrm-vs-kommo?utm_source=github&utm_medium=readme) ·
[vs Trengo](https://fabulacrm.tech/blog/wacrm-vs-trengo?utm_source=github&utm_medium=readme) ·
[vs Chatwoot](https://fabulacrm.tech/blog/wacrm-vs-chatwoot?utm_source=github&utm_medium=readme) ·
[vs respond.io](https://fabulacrm.tech/blog/wacrm-vs-respond-io?utm_source=github&utm_medium=readme) ·
[vs WATI](https://fabulacrm.tech/blog/wacrm-vs-wati?utm_source=github&utm_medium=readme) ·
[vs Interakt](https://fabulacrm.tech/blog/wacrm-vs-interakt?utm_source=github&utm_medium=readme) ·
[en iyi açık kaynak WhatsApp CRM'leri](https://fabulacrm.tech/blog/best-open-source-whatsapp-crm?utm_source=github&utm_medium=readme)

## Kutudan çıktığı haliyle neler sunar?

- **Ortak gelen kutusu** — Resmi WhatsApp Business API üzerinde birden fazla temsilci aynı numara üzerinden çalışabilir; konuşma bazlı atama, durum ve notlar.
- **Kişiler + etiketler + özel alanlar**, CSV içe aktarma ve tekilleştirme.
- **Satış hunileri** (Kanban) — konuşmalarla bağlantılı fırsatlar.
- **Toplu mesajlar (Broadcasts)** — Meta onaylı şablonlar, iletim + okundu takibi, alıcı başına değişken yerleştirme.
- **Kodsuz otomasyonlar** — gelen mesajlar, yeni kişiler, anahtar kelimeler veya zamanlama ile tetikleyiciler; koşullu dallanmalar, beklemeler, etiketler, webhook'lar. Görsel oluşturucu.
- **Yapay zeka yanıt asistanı** — kendi OpenAI veya Anthropic anahtarınızı getirin (şifreli olarak saklanır; kullanıcı başına yapay zeka ücreti yoktur, verileriniz sizde kalır). Gelen kutusunda tek tıkla yapay zeka taslak yanıtları ve ayrıca konuşma başına limitli, temiz insan devri (handoff) özellikli isteğe bağlı otomatik yanıt botu. Bir **bilgi tabanı** (SSS, politikalar, ürün dokümanları) ekleyin; kendi içeriğinizden yanıt versin — hibrit erişim (Postgres tam metin araması veya bir embeddings anahtarı ayarlandığında semantik pgvector).
- **Gerçek zamanlı kontrol paneli** — yanıt süreleri, günlük hacim, huni değeri, modüller arası etkinlik akışı.
- **Ekip hesapları** — ekip arkadaşlarınızı bağlantıyla davet edin, rol tabanlı erişim (sahip / yönetici / temsilci / izleyici), sahiplik devri. Her kurulum hesap kapsamlıdır, böylece tek bir ortak gelen kutusu tüm ekip tarafından yönetilebilir. Tekil kullanım sıfır kurulumla tek kullanıcı olarak kalır.
- **Hesap yönetimi** — e-posta, şifre, avatar, tüm oturumlardan çıkış.
- **Genel REST API** (`/api/v1`) — kapsamlı ve iptal edilebilir API anahtarlarıyla CRM'inizin üzerine kendi otomasyonlarınızı inşa edin. Bkz. [docs/public-api.md](./docs/public-api.md).
- **MCP sunucusu** — CRM'inizi [Model Context Protocol](https://modelcontextprotocol.io) üzerinden Claude, Cursor ve diğer yapay zeka asistanlarıyla yönetin. Varsayılan olarak salt okunur, isteğe bağlı yazma izni. Bkz. [docs/mcp.md](./docs/mcp.md) (sunucu [`mcp-server/`](./mcp-server) içinde).

## Neden çatallamalısınız (fork)?

Bu bir ürün değil, bir **şablondur**. Çatallamak size şunları kazandırır:

- **Tam sahiplik** — sizin kodunuz, sizin Supabase projeniz, sizin alan adınız, sizin verileriniz. SaaS bağımlılığı yok, kullanıcı başına ücretlendirme yok, güven sorunu yok.
- **Tam özelleştirme** — ekibinizin ihtiyaç duyduğu alanları ekleyin, istemediğiniz modülleri kaldırın, her şeyi yeniden tasarlayın. Teknoloji yığını öğrenme eğrisini kısa tutmak için bilerek sade tutulmuştur (Next.js + Supabase + Tailwind).
- **Başlamak için sıfır operasyon yükü** — [Hostinger](https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST) Yönetilen Node.js ile bir fork'u birkaç tıkla yayınlayabilirsiniz. Docker yok, Kubernetes yok, altyapı ekibi gerekmiyor. ([Aşağıya bakın ↓](#-hostinger-üzerinde-yayınlama-önerilen))
- **Gerçek güvenlik temelleri** — token şifreleme (AES-256-GCM), her tabloda RLS, HMAC doğrulamalı webhook'lar, CSP, hız sınırlama (rate limiting), her PR'da CI tip kontrolü/derleme.

Bir framework değil. Bir SDK değil. Bir öğleden sonra ayağa kaldırıp kendinize ait hale getirebileceğiniz somut, çalışan bir CRM.

## Hızlı başlangıç

```bash
# Önce GitHub'da çatallayın (fork): https://github.com/ArnasDon/wacrm → Fork
git clone https://github.com/<kullanici-adiniz>/wacrm.git
cd wacrm
npm install
cp .env.example .env.local   # Supabase + Meta bilgilerini doldurun
npm run dev
```

<http://localhost:3000> adresini açın. `/login` sayfasına (veya zaten giriş yaptıysanız `/dashboard` sayfasına) yönlendirileceksiniz.

Arayüz İngilizce, Korece, Brezilya Portekizcesi ve İspanyolca dillerinde gelir — `.env.local` dosyasında `NEXT_PUBLIC_APP_LOCALE` değerini `en`, `ko`, `pt` veya `es` olarak ayarlayın (dil katalogları `messages/` klasöründedir).

Konteynerleri mi tercih ediyorsunuz? Dockerfile + Docker Compose kurulumu için [docs/docker.md](./docs/docker.md) dosyasına bakın.

## 🚀 Hostinger üzerinde yayınlama (önerilen)

<p align="center">
  <a href="https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST">
    <img src="./.github/assets/hostinger-deploy.png" alt="Node.js uygulamanızı tek tıkla yayınlayın — Hostinger'a dağıtın" width="1000">
  </a>
</p>
<p align="center">
  <a href="https://fabulacrm.tech/docs/deployment-hostinger?utm_source=github&amp;utm_medium=readme">
    <img src="https://img.shields.io/badge/Adım_adım_rehber-fabulacrm.tech%2Fdocs-111?style=for-the-badge" alt="Adım adım rehber" height="44">
  </a>
</p>

**wacrm, [Hostinger](https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST) üzerinde çalışmak üzere geliştirilmiştir.**
Test ettiğimiz, belgelediğimiz ve önerdiğimiz yol budur — bir VPS veya Kubernetes kümesine sahip olmadan üretime hazır bir CRM'i canlıya almanın en hızlı yoludur.

### Neden Hostinger?

| | |
|---|---|
| **Tek tıkla Git dağıtımı** | Depoyu içe aktarın, `main` dalına push'layın; Hostinger derleyip yayınlar. SSH yok, Docker yok, kurulacak CI yok — bu deponun kendi `main` dalı da bu şekilde yayınlanır. |
| **Yönetilen Node.js** | Next.js 16 (App Router, server actions, ISR), [Premium, Business ve Cloud](https://www.hostinger.com/web-apps-hosting?REFERRALCODE=WACRMHOST) paylaşımlı planlarında kutudan çıktığı gibi çalışır. Node sürümlerini, süreçleri veya ters proxy'leri yönetmezsiniz. |
| **Ücretsiz SSL + ücretsiz alan adı** | Özel alan adınızda otomatik Let's Encrypt (veya yıllık planlarla birlikte ücretsiz alan adı). HTTPS varsayılan olarak açıktır — WhatsApp Business webhook'u için gereklidir. |
| **Küresel CDN + LiteSpeed** | Statik varlıklar uç noktalarda (edge) önbelleklenir, dinamik rotalar LiteSpeed üzerinden sunulur. Cloudflare kurulumu gerektirmeden kutudan çıktığı gibi hızlı paneller. |
| **hPanel'de ortam değişkenleri + günlükler** | Supabase anahtarlarını, `ENCRYPTION_KEY` ve `META_APP_SECRET` değerlerini panelden ayarlayın veya yerel `.env` dosyanızı oraya aktarın. Depoya hiçbir gizli bilgi girmez. Aynı arayüzde canlı uygulama günlükleri. |
| **DDoS koruması + günlük yedeklemeler** | Eklentisiz, yerleşik. Webhook uç noktası herkese açık bir hedeftir — uç noktada korumaya sahip olmak önemlidir. |
| **Bir VPS'ten daha ucuz** | Planlar ayda birkaç dolardan başlar — benzer bir yönetilen Node.js sunucusundan katbekat daha uygundur ve veritabanı için ekstra ödeme yapmazsınız (o Supabase'dedir). |
| **7/24 canlı destek** | 20'den fazla dilde canlı sohbet desteği — ekibinizin müşterilerle konuşmak için güvendiği şey CRM'iniz olduğunda oldukça faydalıdır. |

### Bir dakikalık özet

1. Bu depoyu GitHub'da **çatallayın (Fork)**.
2. **hPanel → Websites → Create site** bölümünde **Web App**'i seçin ve fork'unuzu içe aktarın. Hostinger, Next.js ve Node 22'yi otomatik algılar.
3. **Review build settings** ekranında Supabase + Meta ortam değişkenlerinizi ekleyin.
4. **Deploy**'a tıklayın. `main` dalının bir test dağıtımı 1 dakikada canlıya alındı. Bundan sonraki her `main` push'u yeniden dağıtım yapar.

Ekran görüntülü tam anlatım:
**[fabulacrm.tech/docs/deployment-hostinger](https://fabulacrm.tech/docs/deployment-hostinger?utm_source=github&utm_medium=readme)**.

> _Not: wacrm MIT lisanslıdır ve Node.js'in çalıştığı her yerde (Vercel, Railway, kendi VPS'iniz) çalışır. Hostinger önerilir, zorunlu değildir._

## Dokümantasyon

Tam self-host dokümantasyonu — Supabase migration'ları, WhatsApp Business API yapılandırması ve üretim ortamı dağıtımı —
**[fabulacrm.tech/docs](https://fabulacrm.tech/docs?utm_source=github&utm_medium=readme)** adresindedir.

Önemli sayfalar:
- [Başlangıç](https://fabulacrm.tech/docs/getting-started?utm_source=github&utm_medium=readme)
- [Supabase kurulumu](https://fabulacrm.tech/docs/supabase-setup?utm_source=github&utm_medium=readme)
- [WhatsApp kurulumu](https://fabulacrm.tech/docs/whatsapp-setup?utm_source=github&utm_medium=readme)
- [Ortam değişkenleri](https://fabulacrm.tech/docs/environment-variables?utm_source=github&utm_medium=readme)
- [Hostinger'da yayınlama](https://fabulacrm.tech/docs/deployment-hostinger?utm_source=github&utm_medium=readme)
- [Mimari](https://fabulacrm.tech/docs/architecture?utm_source=github&utm_medium=readme)
- [Sorun giderme](https://fabulacrm.tech/docs/troubleshooting?utm_source=github&utm_medium=readme)
- [WhatsApp bağlantı sorunlarını giderme](./docs/whatsapp-connection-troubleshooting.md) — her "Save Configuration" hatasının ne anlama geldiği ve Meta desteğine iletilecek Meta kodu / izleme kimliği (trace id)
- [Tek bir dağıtımda birden fazla WABA](./docs/multi-waba.md) — tek veya birden fazla Meta Uygulaması; `META_APP_SECRET` değişkeninin virgülle ayrılmış listeyi nasıl aldığı
- [Şifreleme anahtarını döndürme (rotation)](./docs/encryption-key-rotation.md) — `ENCRYPTION_KEYS` ile daha yeni bir anahtar ekleyin, saklanan gizli bilgileri `npm run secrets:reencrypt` ile yeniden şifreleyin, ardından eski anahtarı emekliye ayırın
- [Kimlik doğrulama e-postaları](./docs/auth-emails.md) — onay ve şifre sıfırlama bağlantılarının `localhost:3000` yerine *sizin* alan adınıza dönmesi için Supabase'in nelere izin vermesi gerektiği ve `/auth/callback` rotasını nasıl işlediği

## Teknoloji Yığını (Stack)

- **Uygulama** — Next.js 16 (App Router), React 19, TypeScript, Tailwind v4.
- **Veri** — Supabase (Postgres + Auth + Storage + RLS).
- **WhatsApp** — Meta Cloud API (resmi WhatsApp Business API).

## Katkıda Bulunma

Bu ortak geliştirilen bir ürün değil, bir şablondur — beklenen akış ana depoya katkı sağlamak **değil**, çatalla → özelleştir → yayınla şeklindedir. Hata bildirimleri ve güvenlik açıkları memnuniyetle karşılanır; özellik PR'ları genellikle burası yerine kendi fork'unuza aittir. Ayrıntılar [`CONTRIBUTING.md`](./CONTRIBUTING.md) ve [`.github/SECURITY.md`](./.github/SECURITY.md) dosyalarındadır.

## Lisans

[MIT](./LICENSE). Çatallayın, markalayın, barındırın.
