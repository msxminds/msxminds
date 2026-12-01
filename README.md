<div align="center">

<img src="./img/toposite.webp" alt="MSX Minds" width="100%">

# MSX MINDS

**Tecnologia inteligente para transformar dados em resultados.**

[![Site](https://img.shields.io/badge/Site-msxminds.com.br-00f2fe?style=for-the-badge&logo=googlechrome&logoColor=white)](https://msxminds.com.br/)
[![Instagram](https://img.shields.io/badge/Instagram-@msx.minds-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/msx.minds/)
[![YouTube](https://img.shields.io/badge/YouTube-@MsxMinds-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@MsxMinds)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Marcos%20Silva-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/marcos-silva-791b902b8/)
[![Facebook](https://img.shields.io/badge/Facebook-MSX%20Minds-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=61551623679912)
[![TikTok](https://img.shields.io/badge/TikTok-@marcos.silva8692-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@marcos.silva8692?lang=pt-BR)

</div>

---

## 🚀 Sobre a empresa

A **MSX Minds** é uma empresa de tecnologia do **Norte do Paraná** que entrega automação, sistemas sob medida, análise de dados e inteligência artificial para **indústrias, empresas e o agronegócio**.

A missão é simples: **transformar dados em resultados** — menos desperdício, mais produtividade e decisões melhores. Atendemos com diagnóstico gratuito, resposta em até 24h e projetos sob medida (sem pacote genérico).

| 📊 | 🎯 | 🗓️ | 🔧 |
|:---:|:---:|:---:|:---:|
| **50+** | **30+** | **8+** | **4** |
| Projetos entregues | Clientes atendidos | Anos de experiência | Áreas de atuação |

---

## 🛠️ Áreas de atuação

| Área | O que fazemos |
|:---|:---|
| **Automação Industrial** | SCADA, linhas produtivas, controle de processos, IoT industrial e redução de paradas não planejadas. |
| **Automação Rural** | Agronegócio 4.0: sensoriamento, rastreabilidade, otimização de insumos e gestão de produção no campo. |
| **Sistemas Personalizados** | Software sob medida: ERP, gestão, dashboards e plataformas que acompanham a operação real do cliente. |
| **Análise de Dados (BI)** | Dashboards, indicadores e relatórios que transformam planilhas dispersas em decisão rápida. |
| **Inteligência Artificial** | IA generativa, visão computacional, assistentes e automação de processos com LLMs. |
| **Projetos Elétricos** | Painéis CCM, SPDA, aterramento, redes de segurança, laudos e NR-10/NR-12. |
| **Energia Solar** | Usinas solares comerciais e eficiência energética com retorno comprovado. |
| **Marketing 4.0** | Estratégia digital, campanhas pagas, criativos e geração de demanda via WhatsApp. |

---

## 🌐 Site institucional

O site completo está publicado em **[msxminds.com.br](https://msxminds.com.br/)** e é servido diretamente por **GitHub Pages** a partir deste repositório.

| Página | Descrição |
|:---|:---|
| [Home](https://msxminds.com.br/) | Página principal, conversão e diagnóstico gratuito |
| [Serviços](https://msxminds.com.br/prestacao-servico.html) | Catálogo completo de soluções |
| [Catálogo](https://msxminds.com.br/servicos.html) | Serviços detalhados por linha de negócio |
| [Automação](https://msxminds.com.br/automacao.html) | Automação industrial e rural |
| [Inteligência Artificial](https://msxminds.com.br/inteligencia-artificial.html) | IA aplicada a processos reais |
| [Análise de Dados](https://msxminds.com.br/analise-de-dados.html) | Dashboards e Business Intelligence |
| [Sistemas Personalizados](https://msxminds.com.br/sistemas-personalizados.html) | Software sob medida |
| [Projetos Elétricos](https://msxminds.com.br/projetos-eletricos.html) | Painéis, projetos e laudos |
| [Portfólio](https://msxminds.com.br/portfolio.html) | Cases entregues |
| [Blog](https://msxminds.com.br/blog.html) | Conteúdo técnico e educativo |
| [Loja](https://msxminds.com.br/loja.html) | Produtos de automação, segurança eletrônica, redes e infraestrutura |

---

## 🧱 Stack técnica

Site estático, sem build step — publicado direto do repositório.

| Camada | Tecnologias |
|:---|:---|
| **Markup** | HTML5 semântico, JSON-LD (`LocalBusiness`, `WebSite`), Open Graph, canonical, `sitemap.xml` e `robots.txt` |
| **Estilo** | CSS3 puro, **Bootstrap 5.3.8**, Font Awesome 6.4, Google Fonts (Orbitron + Rajdhani), WebP com fallback |
| **Script** | JavaScript vanilla, sem dependências de runtime |
| **Mensuração** | GA4 (ID `G-6YMTXY5KGK`), Google Ads, Meta Pixel e **Pinterest Tag** (ID `2614395978765`), com correspondência avançada via e-mail hasheado em SHA-256 |
| **Infra** | GitHub Pages (build *legacy* a partir de `main`), domínio próprio via `CNAME`, HTTPS forçado |
| **Privacidade** | LGPD by design — banner de consentimento (`js/consent.js`) e rastreamento condicional (`js/tracking.js`) |

### Módulos JavaScript

| Arquivo | Responsabilidade |
|:---|:---|
| `js/main.js` | Comportamentos globais do site (menu, scroll, animações) |
| `js/consent.js` | Banner de consentimento de cookies (LGPD) |
| `js/tracking.js` | Camada de tracking (GA4, Meta Pixel, Google Ads, **Pinterest Tag**) só após consentimento |
| `js/leads.js` | Formulários, geração de lead e abertura do WhatsApp com mensagem pronta (inclui e-mail para a correspondência avançada do Pinterest) |
| `js/landing.js` | Landing pages de campanha (LP-SIS, LP-AGRO, LP-IND, LP-DADOS) |
| `js/loja.js` | Catálogo e carrinho da loja |
| `js/artigos.js` | Hub de artigos do blog |
| `js/compartilhar.js` | Botões de compartilhamento social |
| `js/marketing.js` | Painéis internos de marketing |

---

## 📌 Pinterest Tag (campanhas, público e retargeting)

O **Pinterest Tag** está instalado em **todas as páginas** do site (a base code é carregada pelo `js/tracking.js`, que roda em todas as páginas). Isso permite criar públicos de visitantes do site inteiro e medir conversões das campanhas no Pinterest Ads.

| Item | Valor |
|:---|:---|
| **Tag ID** | `2614395978765` |
| **Base code** | `js/tracking.js` → `carregarPinterest()` (carrega `https://s.pinimg.com/ct/core.js`) |
| **Consentimento** | Carregado **somente após** o visitante aceitar os cookies (`js/consent.js`) |
| **Verificação de domínio** | `<meta name="p:domain_verify" content="12957552140d5d7594028ace0d297ba6" />` no `<head>` das páginas |
| **Correspondência avançada** | `em` (e-mail) e `external_id` (código do lead), hasheados em SHA-256 no navegador |

### Eventos enviados ao Pinterest

| Evento interno | Evento Pinterest | Observação |
|:---|:---|:---|
| `page_view` | `PageVisit` | Dispara em todas as páginas |
| `generate_lead` | `Lead` | Conversão principal — leva `lead_type` e `event_id` |
| `whatsapp_click`, `phone_click`, `email_click` | `Contact` | Contato pelo site |
| `watch_video` | `WatchVideo` | Podcasts do blog (`video_title`) |
| `view_offer` | `ViewCategory` | Visualização de oferta/produto |
| `share_click` | `share` (evento próprio) | Para reportar, mapeie para um evento padrão em **Ads Manager → Conversions → Custom events** |

> ℹ️ O evento `share` é um evento customizado: o Pinterest só o contabiliza depois que ele for mapeado para um evento padrão (por exemplo, `PageVisit`) no painel do Ads Manager.

### Correspondência avançada (Enhanced Match)

- Os **4 formulários de lead** acceptam **e-mail opcional** (`sistemas-personalizados.html`, `automacao-industrial.html`, `automacao-rural.html`, `analise-de-dados.html`).
- O e-mail é normalizado (minúsculas, sem espaços) e hasheado com **SHA-256 no navegador**: o valor em claro **nunca** é enviado ao Pinterest.
- O `external_id` usa o código de atendimento do lead (ex.: `MSX-XXXX`) e também é hasheado.
- A ordem de envio é `pintrk('set', { em, external_id })` → `pintrk('track', 'lead', ...)`, garantindo que a identidade seja anexada ao evento.
- Fallback em pixel (`ct.pinterest.com/v3/`) para o caso de o `core.js` ser bloqueado por extensões de navegador.
- Ao revogar o consentimento, o site chama `pintrk('setconsent', false)`, que interrompe os eventos e limpa o armazenamento local do Pinterest.

### Como verificar

1. Abra o site, aceite o banner de cookies e abra o **DevTools → Network**.
2. Confirme as requisições para `s.pinimg.com/ct/core.js` e `ct.pinterest.com`.
3. No console: `MSXTrack.pinterest.loaded()` → `true` e `MSXTrack.config.pinterest` → `2614395978765`.
4. Em **Pinterest Ads Manager → Conversions**, o tag deve aparecer como *verified* (até 3 horas após o primeiro uso).

---

## 📁 Estrutura do repositório

```
.
├── index.html              # Home
├── prestacao-servico.html  # Página de serviços
├── servicos.html           # Catálogo de serviços
├── automacao.html          # Landing de automação
├── automacao-industrial.html
├── automacao-rural.html
├── analise-de-dados.html
├── inteligencia-artificial.html
├── sistemas-personalizados.html
├── projetos-eletricos.html
├── portfolio.html          # Cases
├── blog.html               # Hub de conteúdos
├── loja.html               # Loja
├── obrigado.html           # Pós-conversão
├── 404.html                # Página de erro (custom_404 do Pages)
├── politica-de-privacidade.html
├── termos-de-uso.html
├── artigos/                # Artigos técnicos do blog
├── css/                    # Folhas de estilo por contexto
├── js/                     # Módulos de comportamento
├── img/                    # Imagens (.webp + fallback .jpeg/.png)
├── video/                  # Vídeos (.mp4 + .webm)
├── marketing/              # Painéis internos de campanha
├── CNAME                   # msxminds.com.br
├── sitemap.xml
└── robots.txt
```

---

## 🚀 Publicação (GitHub Pages)

O repositório usa o modo **legacy**: o Pages serve o conteúdo da branch `main`, na raiz (`/`).

```bash
# clonar
git clone https://github.com/msxminds/msxminds.git

# dentro da pasta
git add .
git commit -m "feat: nova publicação"
git push origin main
```

O build é disparado automaticamente e o site fica disponível em <https://msxminds.com.br/> em ~1 minuto.

> ⚠️ O domínio está registrado no arquivo `CNAME` (`msxminds.com.br`). **Não remova esse arquivo** — sem ele o Pages tentará publicar no endereço padrão do GitHub.

---

## 📬 Contato

| Canal | Detalhe |
|:---|:---|
| 🌐 **Site** | [msxminds.com.br](https://msxminds.com.br/) |
| 💬 **WhatsApp** | [(43) 99668-0049](https://wa.me/5543996680049) |
| 📧 **E-mail** | [msxminds@gmail.com](mailto:msxminds@gmail.com) |
| 📍 **Base** | Rua Vereador Rafael da Silva, 116 — Nova América da Colina, Paraná |
| 🕐 **Atendimento** | Norte do Paraná e região — resposta em até 24h |

---

## 📚 Outros projetos

- [**msxminds/pecuariamoderna**](https://github.com/msxminds/pecuariamoderna) — Pecuária 4.0: um novo rumo da pecuária.

---

## 📄 Licença

© 2026 **MSX Minds**. Todos os direitos reservados.

Textos, marcas, logotipos, imagens, vídeos, layouts e códigos pertencem à MSX Minds e são protegidos pela legislação de propriedade intelectual. Reprodução ou uso sem autorização prévia e por escrito não é permitido — exceto citação com crédito e link para a fonte.

Consulte a [Política de Privacidade](https://msxminds.com.br/politica-de-privacidade.html) e os [Termos de Uso](https://msxminds.com.br/termos-de-uso.html).
