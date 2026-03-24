# MARCA FORTE — Ferro para Marcar Gado
## Site Institucional + Landing Page de Alta Conversão

---

## 📁 Arquivos do projeto

```
marca-forte/
├── index.html      ← Página principal (arquivo principal do site)
├── style.css       ← Estilos premium completos
├── script.js       ← Interatividade (menu, FAQ, animações)
├── vercel.json     ← Configuração opcional para deploy no Vercel
└── README.md       ← Este arquivo
```

---

## 🚀 Como subir no Vercel

1. Acesse https://vercel.com e faça login (ou crie conta gratuita)
2. Clique em "Add New Project"
3. Faça upload da pasta `marca-forte/` OU conecte ao GitHub
4. O Vercel detecta automaticamente que é HTML estático
5. Clique em "Deploy" — pronto!

**Alternativa via GitHub:**
1. Crie repositório no GitHub
2. Faça upload dos 4 arquivos
3. No Vercel, importe o repositório → Deploy automático

---

## 🖼️ Como substituir a logo

Dentro do `index.html`, procure por:
```
<!-- LOGO: substitua a tag abaixo por -->
```

Substitua o bloco `.logo-placeholder` por:
```html
<img src="logo.png" alt="Marca Forte - Ferro para Marcar Gado" class="logo-img" style="height:48px;width:auto" />
```

E adicione no CSS:
```css
.logo-img { height: 48px; width: auto; }
```

Faça o mesmo no rodapé (busque por `<!-- LOGO RODAPÉ: `).

---

## 🖼️ Como adicionar fotos reais na Galeria

No `index.html`, localize os blocos `.gallery-placeholder` e substitua por:
```html
<img src="foto-marca-01.jpg" alt="Marca de gado personalizada em aço" class="gallery-img" style="width:100%;height:100%;object-fit:cover;border-radius:12px" />
```

---

## 📸 Como adicionar thumbnails reais do Instagram

Nos cards `.insta-thumb`, você pode adicionar uma imagem de fundo:
```css
.insta-thumb--1 {
  background-image: url('thumb-reel-1.jpg');
  background-size: cover;
  background-position: center;
}
```
Ou substituir por `<img>` dentro do `.insta-thumb`.

---

## 🎨 Personalizar cores

Todas as cores estão em variáveis CSS no topo do `style.css`:
```css
:root {
  --gold: #c9a227;       /* Dourado principal */
  --dark: #111111;       /* Fundo principal */
  --black: #0d0d0d;      /* Fundo mais escuro */
  ...
}
```

---

## 📞 Contatos configurados

- WhatsApp: +55 38 99722-1779
- Link WA: https://wa.me/5538997221779?text=...
- Instagram: @marcaforteoficial
- Endereço: Av. Geraldo Athayde, 809 - Montes Claros - MG

---

## ✅ Checklist antes de publicar

- [ ] Substituir logo placeholder pela logo real
- [ ] Adicionar fotos reais na galeria
- [ ] Adicionar thumbnails reais dos Reels do Instagram
- [ ] Testar WhatsApp clicando nos botões
- [ ] Testar em celular (mobile-first)
- [ ] Verificar links de Instagram
- [ ] Adicionar favicon.ico real com ícone do touro

---

Desenvolvido para Marca Forte · Ferro para Marcar Gado  
Montes Claros — MG · Brasil
