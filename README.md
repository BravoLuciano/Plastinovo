# Plastinovo Embalagens Plásticas — Site Institucional

Site institucional dinâmico e moderno da **Plastinovo Embalagens Plásticas**, com base no logo e na apresentação da empresa.

## Como visualizar

1. Abra a pasta `site` no explorador de arquivos.
2. Dê duplo clique em `index.html` para abrir no navegador.

Ou use um servidor local (opcional):

- **VS Code:** extensão "Live Server" → botão "Go Live".
- **Node:** `npx serve .` na pasta `site`.

## Estrutura

- `index.html` — estrutura e conteúdo das seções
- `styles.css` — estilos, layout responsivo e animações
- `script.js` — menu mobile, scroll suave, revelar ao rolar, formulário WhatsApp

## Personalização

### Logo

O cabeçalho usa por enquanto o nome **PLASTINOVO** e **Embalagens Plásticas** em texto. Para usar a arte do logo em PDF:

1. Exporte o logo do PDF para PNG ou SVG (fundo transparente).
2. Crie a pasta `site/assets` e salve o arquivo (ex.: `logo.png`).
3. No `index.html`, substitua o bloco do logo por:
   ```html
   <a href="#hero" class="logo">
     <img src="assets/logo.png" alt="Plastinovo Embalagens Plásticas" class="logo-img">
   </a>
   ```
4. No `styles.css`, adicione algo como:
   ```css
   .logo-img { height: 48px; width: auto; display: block; }
   ```

### WhatsApp (formulário de contato)

No arquivo `script.js`, localize a linha:

```javascript
var empresaWhatsApp = '5519';
```

Altere para o número completo da empresa (DDI + DDD + número), só dígitos. Ex.: `5519999999999`. Ao enviar o formulário, será aberto o WhatsApp com a mensagem preenchida.

### Cores

As cores principais estão em variáveis no início do `styles.css`:

- `--color-primary` — verde-água principal
- `--color-primary-dark` — tom mais escuro
- `--color-accent` — destaque (ex.: títulos e ícones)

Ajuste essas variáveis para alinhar ao manual da marca, se houver.

## Conteúdo

O conteúdo foi baseado na **Apresentação Institucional** da Plastinovo (missão, visão, valores, produtos, diferencial e sustentabilidade). Para alterar textos, edite diretamente o `index.html`.

---

**Plastinovo Embalagens Plásticas** — *Tecnologia que protege.*  
Americana, SP.
