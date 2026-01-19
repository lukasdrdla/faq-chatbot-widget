# FAQ Chatbot Widget

Jednoduchý FAQ chatbot widget pro React/Next.js aplikace a HTML weby. Bez databáze - pouze s předem definovanými otázkami a odpověďmi.

## Funkce

- Plovoucí chat bublina v rohu obrazovky
- Moderní minimalistický design
- Keyword-based vyhledávání odpovědí
- Quick replies (rychlé návrhy otázek)
- Typing indikátor
- Plně responsive (fullscreen na mobilu)
- Customizovatelné barvy a branding
- Výchozí české texty

## Instalace

```bash
npm install @lukasdrdla/faq-chatbot
```

## Použití v React/Next.js

```tsx
import { FAQChatbot } from '@lukasdrdla/faq-chatbot';

const faqs = [
  {
    id: 'hours',
    question: 'V kolik máte otevřeno?',
    keywords: ['hodiny', 'otevřeno', 'zavřeno', 'čas'],
    answer: 'Po-Pá: 9:00-17:00'
  },
  {
    id: 'contact',
    question: 'Jak vás mohu kontaktovat?',
    keywords: ['kontakt', 'telefon', 'email'],
    answer: '<a href="tel:+420123456789">+420 123 456 789</a>'
  }
];

function App() {
  return (
    <FAQChatbot
      faqs={faqs}
      theme={{ primaryColor: '#007bff' }}
      branding={{
        title: 'Jak vám mohu pomoci?',
        botName: 'Asistent'
      }}
      behavior={{
        quickReplies: ['V kolik máte otevřeno?', 'Kontakt?']
      }}
    />
  );
}
```

## Použití pomocí script tagu (HTML)

```html
<script src="https://cdn.example.com/faq-widget.min.js"></script>
<script>
  window.initFAQChatbot({
    faqs: [
      {
        id: 'hours',
        question: 'Otevírací doba?',
        keywords: ['hodiny', 'otevřeno'],
        answer: 'Po-Pá: 9:00-17:00'
      }
    ],
    theme: { primaryColor: '#e74c3c' },
    branding: { title: 'Potřebujete pomoc?' }
  });
</script>
```

## Konfigurace

### FAQEntry

| Vlastnost | Typ | Popis |
|-----------|-----|-------|
| `id` | `string` | Unikátní identifikátor |
| `question` | `string` | Zobrazená otázka |
| `keywords` | `string[]` | Klíčová slova pro matching |
| `patterns` | `string[]` | Alternativní formulace (volitelné) |
| `answer` | `string` | Odpověď (může obsahovat HTML) |
| `category` | `string` | Kategorie (volitelné) |

### Theme

| Vlastnost | Výchozí | Popis |
|-----------|---------|-------|
| `primaryColor` | `#007bff` | Hlavní barva |
| `backgroundColor` | `#ffffff` | Barva pozadí |
| `userMessageColor` | `#007bff` | Barva zpráv uživatele |
| `botMessageColor` | `#f1f3f5` | Barva zpráv bota |

### Branding

| Vlastnost | Výchozí | Popis |
|-----------|---------|-------|
| `title` | `Ahoj! 👋` | Hlavní titulek |
| `subtitle` | `Jak vám mohu pomoci?` | Podtitulek |
| `botName` | `Asistent` | Jméno bota |
| `botAvatar` | `🤖` | Avatar (emoji nebo URL) |

### Behavior

| Vlastnost | Výchozí | Popis |
|-----------|---------|-------|
| `defaultOpen` | `false` | Otevřít při načtení |
| `showQuickReplies` | `true` | Zobrazit návrhy |
| `quickReplies` | `[]` | Seznam návrhů |
| `placeholder` | `Napište svůj dotaz...` | Placeholder |
| `typingDelay` | `800` | Zpoždění odpovědi (ms) |

### Position

| Vlastnost | Výchozí | Popis |
|-----------|---------|-------|
| `placement` | `bottom-right` | Pozice (`bottom-right`, `bottom-left`, `top-right`, `top-left`) |
| `offsetX` | `20` | Horizontální odsazení (px) |
| `offsetY` | `20` | Vertikální odsazení (px) |

## Vývoj

```bash
# Instalace závislostí
npm install

# Spuštění dev serveru
npm run dev

# Build knihovny
npm run build:lib
```

## Licence

MIT
