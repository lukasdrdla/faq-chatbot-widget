/**
 * Příklad použití FAQ Chatbot v React aplikaci
 *
 * Instalace:
 * npm install @lukasdrdla/faq-chatbot
 *
 * Import:
 * import { FAQChatbot } from '@lukasdrdla/faq-chatbot';
 */

import React from 'react';
// import { FAQChatbot } from '@lukasdrdla/faq-chatbot';
import { FAQChatbot } from '../../src'; // Pro lokální vývoj

// Definice FAQ pro vaši firmu
const companyFaqs = [
  {
    id: 'hours',
    question: 'V kolik máte otevřeno?',
    keywords: ['hodiny', 'otevřeno', 'zavřeno', 'čas', 'kdy'],
    patterns: ['kdy máte otevřeno', 'otevírací doba'],
    answer: `
      <strong>Otevírací doba:</strong><br>
      Pondělí - Pátek: 9:00 - 17:00<br>
      Sobota: 10:00 - 14:00<br>
      Neděle: Zavřeno
    `,
    category: 'Obecné',
  },
  {
    id: 'contact',
    question: 'Jak vás mohu kontaktovat?',
    keywords: ['kontakt', 'telefon', 'email', 'napsat', 'zavolat'],
    answer: `
      Můžete nás kontaktovat:<br>
      📞 <a href="tel:+420123456789">+420 123 456 789</a><br>
      📧 <a href="mailto:info@vasefirma.cz">info@vasefirma.cz</a>
    `,
    category: 'Kontakt',
  },
  {
    id: 'location',
    question: 'Kde vás najdu?',
    keywords: ['adresa', 'kde', 'sídlo', 'mapa', 'lokace'],
    answer: `
      📍 <strong>Naše adresa:</strong><br>
      Ulice 123<br>
      110 00 Praha 1<br><br>
      <a href="https://maps.google.com" target="_blank">Zobrazit na mapě →</a>
    `,
    category: 'Kontakt',
  },
  {
    id: 'services',
    question: 'Jaké služby nabízíte?',
    keywords: ['služby', 'nabízíte', 'co děláte', 'nabídka'],
    answer: `
      Nabízíme tyto služby:
      <ul>
        <li>🌐 Tvorba webových stránek</li>
        <li>📱 Mobilní aplikace</li>
        <li>🎨 Grafický design</li>
        <li>📈 Online marketing</li>
      </ul>
    `,
    category: 'Služby',
  },
  {
    id: 'pricing',
    question: 'Kolik stojí vaše služby?',
    keywords: ['cena', 'ceník', 'stojí', 'kolik'],
    answer: `
      Ceny závisí na rozsahu projektu.<br><br>
      Pro nezávaznou kalkulaci nás kontaktujte s popisem vašeho projektu.
    `,
    category: 'Služby',
  },
];

export default function App() {
  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Moje aplikace</h1>
      <p>Toto je ukázka integrace FAQ Chatbot widgetu do React aplikace.</p>

      {/* FAQ Chatbot Widget */}
      <FAQChatbot
        faqs={companyFaqs}
        // Vlastní barvy
        theme={{
          primaryColor: '#6366f1', // Indigo
        }}
        // Branding
        branding={{
          title: 'Ahoj! 👋',
          subtitle: 'Jak vám mohu pomoci?',
          botName: 'Firemní asistent',
          botAvatar: '🤖',
        }}
        // Chování
        behavior={{
          showQuickReplies: true,
          quickReplies: [
            'V kolik máte otevřeno?',
            'Jak vás mohu kontaktovat?',
            'Jaké služby nabízíte?',
          ],
          welcomeMessage:
            'Ahoj! Jsem váš virtuální asistent. Zeptejte se mě na cokoliv!',
          typingDelay: 600,
        }}
        // Pozice
        position={{
          placement: 'bottom-right',
          offsetX: 24,
          offsetY: 24,
        }}
        // Event handlery
        onMessageSent={(message) => {
          console.log('Uživatel odeslal:', message);
          // Zde můžete přidat analytics tracking
        }}
        onToggle={(isOpen) => {
          console.log('Chat je nyní:', isOpen ? 'otevřený' : 'zavřený');
        }}
      />
    </div>
  );
}
