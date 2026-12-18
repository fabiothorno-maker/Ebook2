# 🏗️ Landing Page - Ebook AutoCAD Architecture

Landing page de alta conversão para distribuição gratuita do ebook "Domine o AutoCAD Architecture". Construída com HTML/CSS/JS vanilla, mobile-first, acessível e pronta para deploy.

## 📁 Estrutura de Arquivos

```
landing-page-aca/
├── index.html          # HTML semântico completo
├── styles.css          # Design system + componentes
├── script.js           # Validação, tracking, lazy load
├── favicon.svg         # Favicon vetorial (Autodesk red)
├── ebook-mockup.png    # [ADICIONAR] Mockup 3D do ebook
├── og-image.jpg        # [ADICIONAR] Imagem para redes sociais (1200x630)
└── README.md           # Este arquivo
```

## ✨ Features

- ✅ **Mobile-first** responsivo (320px → 1440px+)
- ✅ **Acessível** (WCAG 2.1 AA): ARIA, foco visível, semântica, reduced motion
- ✅ **Performance**: lazy load imagens, prefetch, CSS otimizado
- ✅ **Design System**: variáveis CSS, espaçamento consistente, dark mode ready
- ✅ **Forms inteligentes**: validação, loading state, honeypot-ready
- ✅ **Tracking nativo**: GA4, Meta Pixel, Google Ads, eventos customizados
- ✅ **Toast notifications** para feedback visual
- ✅ **Scroll reveal** animations (respeita `prefers-reduced-motion`)
- ✅ **SEO ready**: JSON-LD, Open Graph, Twitter Cards, meta tags

## 🚀 Deploy Rápido

### Opção 1: Netlify (Recomendado - Grátis)
```bash
# 1. Instale Netlify CLI
npm install -g netlify-cli

# 2. Na pasta do projeto
netlify deploy --prod --dir=.
```

### Opção 2: Vercel
```bash
npm install -g vercel
vercel --prod
```

### Opção 3: Cloudflare Pages
1. Conecte seu repositório GitHub/GitLab
2. Build command: (vazio - site estático)
3. Output directory: `/`

### Opção 4: Hospedagem Tradicional (FTP/cPanel)
Faça upload de todos os arquivos para `public_html/` ou `www/`.

## ⚙️ Configuração Obrigatória

### 1. Endpoint do Formulário
Edite `script.js` linha 13:
```javascript
apiEndpoint: 'https://SEU-WEBHOOK-AQUI.com/lead',
```

**Opções de backend:**
| Ferramenta | Como configurar |
|------------|-----------------|
| **n8n** (self-hosted) | Webhook node → HTTP Request → Email/SendGrid |
| **Make (Integromat)** | Webhook → Email/CRM |
| **Zapier** | Catch Hook → Action (ActiveCampaign, MailerLite, etc.) |
| **Formspree** | `https://formspree.io/f/SEU_ID` |
| **Netlify Forms** | Adicione `data-netlify="true"` no `<form>` |
| **Backend próprio** | POST JSON para sua API |

### 2. Analytics (Opcional mas Recomendado)

**Google Analytics 4** - Adicione no `<head>` do `index.html`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Meta Pixel (Facebook)** - Adicione no `<head>`:
```html
<!-- Meta Pixel Code -->
<script>
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'SEU_PIXEL_ID');
  fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=SEU_PIXEL_ID&ev=PageView&noscript=1"/></noscript>
```

### 3. Imagens Necessárias

| Arquivo | Dimensões | Descrição |
|---------|-----------|-----------|
| `ebook-mockup.png` | 400×500px | Mockup 3D do ebook (transparent bg preferível) |
| `og-image.jpg` | 1200×630px | Imagem para WhatsApp/LinkedIn/Facebook/Twitter |

**Gerar mockup rápido:**
- [Boxshot](https://boxshot.com) (online)
- [Figma Mockup Plugin](https://www.figma.com/community/plugin/...)
- [Canva](https://canva.com) → "Book mockup"

### 4. Domínio Personalizado
Configure DNS:
```
Tipo: CNAME
Nome: @ ou www
Valor: seu-projeto.netlify.app (ou vercel.app, pages.dev)
```

## 🔧 Personalização

### Cores (Design System)
Edite variáveis em `styles.css` linhas 1-50:
```css
:root {
  --primary: #e31e24;      /* Vermelho Autodesk */
  --secondary: #003366;    /* Azul arquitetura */
  --dark: #1a1a2e;         /* Fundo dark */
  /* ... */
}
```

### Textos/Copy
Edite diretamente no `index.html`. Seções principais:
- Hero headline (linha ~28)
- Benefícios (linha ~65)
- Capítulos do ebook (linha ~105)
- Depoimentos (linha ~185)
- FAQ (linha ~260)

### Adicionar/Remover Seções
Cada `<section>` é independente. Copie/cole ou delete conforme necessário.

## 📊 Otimização de Conversão (CRO)

### Testes A/B Sugeridos
| Elemento | Variação A | Variação B |
|----------|------------|------------|
| Headline | "Domine o AutoCAD Architecture" | "Migre do AutoCAD 2D para BIM em 7 dias" |
| Botão | "Quero meu Ebook Grátis →" | "Baixar PDF + Templates Grátis" |
| Campos | Só e-mail | E-mail + Nome |
| Cor botão | Vermelho (#e31e24) | Laranja (#f59e0b) |
| Mockup | Capa 3D | Print de página interna |

**Ferramentas gratuitas:** Google Optimize (sunsetting), VWO Free, Microsoft Clarity (heatmaps)

### Checklist Pré-Lançamento
- [ ] Formulário conectado e testado (entrada no CRM/email)
- [ ] E-mail de entrega automático configurado
- [ ] GA4 + Meta Pixel disparando eventos `generate_lead`
- [ ] `og-image.jpg` renderiza corretamente no [Facebook Debugger](https://developers.facebook.com/tools/debug/)
- [ ] Testado no mobile (Chrome DevTools device toolbar)
- [ ] Velocidade no [PageSpeed Insights](https://pagespeed.web.dev/) > 90
- [ ] Acessibilidade no [WAVE](https://wave.webaim.org/) sem erros críticos
- [ ] HTTPS ativo (certificado SSL válido)
- [ ] `robots.txt` e `sitemap.xml` configurados

## 📧 Entrega do Lead Magnet

### Estrutura de arquivos para o lead:
```
lead-magnet/
├── ebook-aca-completo.pdf          (52 páginas)
├── templates/
│   ├── template-residencial-nbr.dwt
│   ├── template-comercial.dwt
│   └── template-detalhamento.dwt
├── plot-style-nbr.ctb
└── palettes-aca.atc
```

### Automação de entrega (exemplo n8n):
```
Webhook (form submit)
  → Set: email, utm params
  → IF: email válido?
    → TRUE: Send Email (Gmail/SendGrid/Amazon SES)
      → Attach: ZIP com 6 arquivos
      → Template: "Seu ebook ACA chegou! 🎁"
    → FALSE: Log error → Slack/Teams notification
```

### Link de download seguro (opcional)
Use URLs assinadas (AWS S3 + CloudFront, ou Google Drive com expiração):
```javascript
// Exemplo Node.js + AWS SDK
const signedUrl = s3.getSignedUrl('getObject', {
  Bucket: 'meus-ebooks',
  Key: 'aca-ebook-v1.zip',
  Expires: 3600 // 1 hora
});
```

## 🛡️ LGPD / Privacidade

O formulário coleta apenas **e-mail**. Para conformidade:

1. **Política de Privacidade** - Crie página `/privacidade.html`
2. **Checkbox de consentimento** (opcional, mas recomendado):
```html
<label class="consent-checkbox">
  <input type="checkbox" name="consent" required>
  <span>Concordo em receber conteúdos sobre AutoCAD Architecture (LGPD Art. 7º)</span>
</label>
```
3. **Double Opt-in** - Configure no seu provedor de e-mail (ActiveCampaign, MailerLite, etc.)
4. **Direito ao esquecimento** - Link "Descadastrar" em todos e-mails

## 📈 Métricas para Acompanhar

| Métrica | Meta Inicial | Ferramenta |
|---------|--------------|------------|
| Taxa de conversão (visitante → lead) | 3-5% | GA4 / Meta Ads |
| Custo por lead (se tráfego pago) | < R$ 15 | Meta Ads / Google Ads |
| Taxa de abertura do e-mail de entrega | > 40% | Seu ESP |
| Taxa de clique no link de download | > 60% | Seu ESP / Bitly |
| Bounce rate da landing | < 60% | GA4 |
| Tempo médio na página | > 90s | GA4 / Clarity |

## 🐛 Troubleshooting

### Formulário não envia
1. Verifique `CONFIG.apiEndpoint` no `script.js`
2. Abra DevTools → Network → envie formulário → veja erro
3. CORS: seu backend deve permitir `Access-Control-Allow-Origin: *` ou seu domínio

### Imagens não carregam
- Verifique se `ebook-mockup.png` existe na raiz
- Lazy load: imagem só carrega quando entra no viewport

### Estilos quebrados no mobile
- Teste com Device Toolbar (F12 → Ctrl+Shift+M)
- Verifique se `viewport` meta tag está no `<head>`

### GA4 não mostra eventos
- Use [GA4 DebugView](https://analytics.google.com/analytics/web/#/pXXXXXXX/realtime/report-debugview)
- Verifique se `gtag` está carregando antes do `script.js`

## 📄 Licença

MIT License - Use livremente para projetos pessoais ou comerciais.

**Nota:** Não afiliado à Autodesk, Inc. AutoCAD Architecture é marca registrada da Autodesk.

---

## 🤝 Suporte

Dúvidas? Abra uma [Issue](../../issues) ou envie e-mail para **contato@arquiteturadigital.com.br**

---

**Feito com 🧱 para arquitetos que querem evoluir do 2D para BIM nativo.**# Ebook
# Ebook2
