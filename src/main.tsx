import React from 'react';
import ReactDOM from 'react-dom/client';
import { FAQChatbot } from './index';
import type { FAQEntry } from './types';

// Ukázkové FAQ pro demo
const demoFaqs: FAQEntry[] = [
  {
    id: 'hours',
    question: 'V kolik máte otevřeno?',
    keywords: ['hodiny', 'otevřeno', 'zavřeno', 'čas', 'kdy', 'otevírací', 'doba'],
    patterns: ['kdy máte otevřeno', 'otevírací doba', 'pracovní doba'],
    answer: '<strong>Otevírací doba:</strong><br>Pondělí - Pátek: 9:00 - 17:00<br>Sobota: 10:00 - 14:00<br>Neděle: Zavřeno',
    category: 'Obecné',
  },
  {
    id: 'contact',
    question: 'Jak vás mohu kontaktovat?',
    keywords: ['kontakt', 'telefon', 'email', 'mail', 'číslo', 'zavolat', 'napsat'],
    patterns: ['jak vás kontaktovat', 'telefonní číslo', 'emailová adresa'],
    answer: 'Můžete nás kontaktovat:<br>📞 Telefon: <a href="tel:+420123456789">+420 123 456 789</a><br>📧 Email: <a href="mailto:info@example.cz">info@example.cz</a><br>💬 Nebo využijte tento chat!',
    category: 'Kontakt',
  },
  {
    id: 'location',
    question: 'Kde vás najdu?',
    keywords: ['adresa', 'kde', 'najít', 'sídlo', 'pobočka', 'mapa', 'lokace'],
    patterns: ['kde sídlíte', 'jaká je vaše adresa', 'kde vás najdu'],
    answer: '📍 Najdete nás na adrese:<br><strong>Příkladná 123, 110 00 Praha 1</strong><br><br>Jsme 5 minut chůze od metra Můstek (linka A, B).',
    category: 'Kontakt',
  },
  {
    id: 'services',
    question: 'Jaké služby nabízíte?',
    keywords: ['služby', 'nabízíte', 'co děláte', 'nabídka', 'portfolio'],
    patterns: ['co nabízíte', 'jaké máte služby', 'co děláte'],
    answer: 'Nabízíme tyto služby:<br><ul><li>🌐 Tvorba webových stránek</li><li>📱 Mobilní aplikace</li><li>🎨 Grafický design</li><li>📈 Online marketing</li></ul>Pro více informací nás neváhejte kontaktovat!',
    category: 'Služby',
  },
  {
    id: 'pricing',
    question: 'Kolik stojí vaše služby?',
    keywords: ['cena', 'ceník', 'stojí', 'kolik', 'ceny', 'nabídka', 'kalkulace'],
    patterns: ['kolik to stojí', 'jaké jsou ceny', 'cenová nabídka'],
    answer: 'Ceny závisí na rozsahu projektu. Pro nezávaznou kalkulaci nás kontaktujte s popisem vašeho projektu.<br><br>📧 <a href="mailto:info@example.cz">info@example.cz</a>',
    category: 'Služby',
  },
  {
    id: 'payment',
    question: 'Jaké platební metody přijímáte?',
    keywords: ['platba', 'zaplatit', 'faktura', 'karta', 'hotovost', 'převod'],
    patterns: ['jak zaplatit', 'platební metody', 'způsob platby'],
    answer: 'Přijímáme tyto platební metody:<br><ul><li>💳 Platební kartou</li><li>🏦 Bankovním převodem</li><li>💵 Hotově na pobočce</li></ul>Faktury vystavujeme standardně se 14denní splatností.',
    category: 'Platby',
  },
];

// Render aplikace
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FAQChatbot
      faqs={demoFaqs}
      theme={{
        primaryColor: '#667eea',
      }}
      branding={{
        title: 'Ahoj! 👋',
        subtitle: 'Jak vám mohu pomoci?',
        botName: 'Asistent',
        botAvatar: '🤖',
      }}
      behavior={{
        showQuickReplies: true,
        quickReplies: [
          'V kolik máte otevřeno?',
          'Jak vás mohu kontaktovat?',
          'Jaké služby nabízíte?',
        ],
        welcomeMessage: 'Ahoj! 👋 Jsem váš virtuální asistent. Zeptejte se mě na cokoliv ohledně našich služeb, otevírací doby nebo kontaktů.',
      }}
      position={{
        placement: 'bottom-right',
        offsetX: 24,
        offsetY: 24,
      }}
      onMessageSent={(msg) => console.log('Uživatel napsal:', msg)}
      onToggle={(isOpen) => console.log('Chat je:', isOpen ? 'otevřený' : 'zavřený')}
    />
  </React.StrictMode>
);
