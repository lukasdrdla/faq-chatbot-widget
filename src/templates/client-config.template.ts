/**
 * ========================================
 * ŠABLONA PRO NOVÉHO KLIENTA
 * ========================================
 *
 * Instrukce:
 * 1. Zkopíruj tento soubor
 * 2. Přejmenuj na: [nazev-firmy].config.ts
 * 3. Vyplň údaje níže
 * 4. Importuj a použij v projektu
 */

import type { FAQChatbotConfig } from '../types';

// ========================================
// 1. ZÁKLADNÍ ÚDAJE FIRMY
// ========================================

const FIRMA = {
  nazev: 'Název Firmy s.r.o.',
  primaryColor: '#007bff',  // Hlavní barva brandu (HEX)

  // Kontakt
  telefon: '+420 123 456 789',
  email: 'info@firma.cz',

  // Adresa
  ulice: 'Hlavní 123',
  mesto: 'Praha 1',
  psc: '110 00',
  mapaUrl: 'https://mapy.cz/...',

  // Otevírací doba
  oteviraci: {
    poPa: '9:00 - 17:00',
    sobota: '10:00 - 14:00',
    nedele: 'Zavřeno',
  },

  // Služby (co firma nabízí)
  sluzby: [
    'Služba 1',
    'Služba 2',
    'Služba 3',
  ],
};

// ========================================
// 2. FAQ - OTÁZKY A ODPOVĚDI
// ========================================

const faqs = [
  // Otevírací doba
  {
    id: 'hours',
    question: 'Jaká je vaše otevírací doba?',
    keywords: ['hodiny', 'otevřeno', 'zavřeno', 'kdy', 'otevírací', 'doba', 'čas'],
    answer: `
      <strong>Otevírací doba:</strong><br>
      Po-Pá: ${FIRMA.oteviraci.poPa}<br>
      Sobota: ${FIRMA.oteviraci.sobota}<br>
      Neděle: ${FIRMA.oteviraci.nedele}
    `,
  },

  // Kontakt
  {
    id: 'contact',
    question: 'Jak vás mohu kontaktovat?',
    keywords: ['kontakt', 'telefon', 'email', 'zavolat', 'napsat', 'číslo'],
    answer: `
      📞 <a href="tel:${FIRMA.telefon.replace(/\s/g, '')}">${FIRMA.telefon}</a><br>
      📧 <a href="mailto:${FIRMA.email}">${FIRMA.email}</a>
    `,
  },

  // Adresa
  {
    id: 'address',
    question: 'Kde vás najdu?',
    keywords: ['adresa', 'kde', 'mapa', 'sídlo', 'pobočka', 'najít'],
    answer: `
      📍 <strong>${FIRMA.ulice}</strong><br>
      ${FIRMA.psc} ${FIRMA.mesto}<br><br>
      <a href="${FIRMA.mapaUrl}" target="_blank">Zobrazit na mapě →</a>
    `,
  },

  // Služby
  {
    id: 'services',
    question: 'Jaké služby nabízíte?',
    keywords: ['služby', 'nabídka', 'co děláte', 'nabízíte', 'portfolio'],
    answer: `
      Nabízíme:<br>
      ${FIRMA.sluzby.map(s => `• ${s}`).join('<br>')}
    `,
  },

  // Ceník
  {
    id: 'pricing',
    question: 'Kolik stojí vaše služby?',
    keywords: ['cena', 'ceník', 'stojí', 'kolik', 'ceny'],
    answer: `
      Ceny závisí na rozsahu projektu.<br><br>
      Pro nezávaznou kalkulaci nás kontaktujte:<br>
      📧 <a href="mailto:${FIRMA.email}">${FIRMA.email}</a>
    `,
  },

  // Objednávka
  {
    id: 'booking',
    question: 'Jak si mohu objednat?',
    keywords: ['objednat', 'rezervace', 'termín', 'schůzka', 'domluvit'],
    answer: `
      Objednejte se:<br>
      📞 <a href="tel:${FIRMA.telefon.replace(/\s/g, '')}">${FIRMA.telefon}</a><br>
      📧 <a href="mailto:${FIRMA.email}">${FIRMA.email}</a>
    `,
  },
];

// ========================================
// 3. EXPORTOVANÁ KONFIGURACE
// ========================================

export const clientConfig: FAQChatbotConfig = {
  faqs,

  theme: {
    primaryColor: FIRMA.primaryColor,
  },

  branding: {
    title: 'Ahoj! 👋',
    subtitle: 'Jak vám mohu pomoci?',
    botName: `${FIRMA.nazev} Asistent`,
    botAvatar: '🤖',
  },

  behavior: {
    showQuickReplies: true,
    quickReplies: [
      'Jaká je otevírací doba?',
      'Jak vás kontaktovat?',
      'Jaké služby nabízíte?',
    ],
    welcomeMessage: `Ahoj! 👋 Jsem virtuální asistent ${FIRMA.nazev}. Zeptejte se mě na cokoliv!`,
  },

  position: {
    placement: 'bottom-right',
    offsetX: 24,
    offsetY: 24,
  },
};

// ========================================
// 4. POUŽITÍ V REACT KOMPONENTĚ
// ========================================

/*
import { FAQChatbot } from '@lukasdrdla/faq-chatbot';
import { clientConfig } from './configs/firma.config';

export function App() {
  return (
    <>
      <YourContent />
      <FAQChatbot {...clientConfig} />
    </>
  );
}
*/
