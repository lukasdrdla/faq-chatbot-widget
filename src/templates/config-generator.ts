/**
 * ========================================
 * GENERÁTOR KONFIGURACE PRO KLIENTY
 * ========================================
 *
 * Vyplň údaje a zavolej generateConfig() - hotovo!
 */

import type { FAQChatbotConfig, FAQEntry } from '../types';

/**
 * Vstupní údaje klienta
 */
export interface ClientInfo {
  // Základní
  nazevFirmy: string;
  primaryColor: string;

  // Kontakt
  telefon: string;
  email: string;

  // Adresa
  adresa: {
    ulice: string;
    mesto: string;
    psc: string;
    mapaUrl?: string;
  };

  // Otevírací doba
  oteviracka: {
    poPa: string;
    sobota?: string;
    nedele?: string;
  };

  // Služby
  sluzby: string[];

  // Extra FAQ (volitelné)
  extraFaq?: FAQEntry[];
}

/**
 * Vygeneruje kompletní konfiguraci chatbota z údajů klienta
 */
export function generateConfig(client: ClientInfo): FAQChatbotConfig {
  const faqs: FAQEntry[] = [
    // Otevírací doba
    {
      id: 'hours',
      question: 'Jaká je vaše otevírací doba?',
      keywords: ['hodiny', 'otevřeno', 'zavřeno', 'kdy', 'otevírací', 'doba', 'čas'],
      answer: `
        <strong>Otevírací doba:</strong><br>
        Po-Pá: ${client.oteviracka.poPa}<br>
        ${client.oteviracka.sobota ? `Sobota: ${client.oteviracka.sobota}<br>` : ''}
        ${client.oteviracka.nedele ? `Neděle: ${client.oteviracka.nedele}` : ''}
      `.trim(),
    },

    // Kontakt
    {
      id: 'contact',
      question: 'Jak vás mohu kontaktovat?',
      keywords: ['kontakt', 'telefon', 'email', 'zavolat', 'napsat', 'číslo'],
      answer: `
        📞 <a href="tel:${client.telefon.replace(/\s/g, '')}">${client.telefon}</a><br>
        📧 <a href="mailto:${client.email}">${client.email}</a>
      `.trim(),
    },

    // Adresa
    {
      id: 'address',
      question: 'Kde vás najdu?',
      keywords: ['adresa', 'kde', 'mapa', 'sídlo', 'pobočka', 'najít'],
      answer: `
        📍 <strong>${client.adresa.ulice}</strong><br>
        ${client.adresa.psc} ${client.adresa.mesto}
        ${client.adresa.mapaUrl ? `<br><br><a href="${client.adresa.mapaUrl}" target="_blank">Zobrazit na mapě →</a>` : ''}
      `.trim(),
    },

    // Služby
    {
      id: 'services',
      question: 'Jaké služby nabízíte?',
      keywords: ['služby', 'nabídka', 'co děláte', 'nabízíte', 'portfolio'],
      answer: `
        Nabízíme:<br>
        ${client.sluzby.map(s => `• ${s}`).join('<br>')}
      `.trim(),
    },

    // Ceník
    {
      id: 'pricing',
      question: 'Kolik stojí vaše služby?',
      keywords: ['cena', 'ceník', 'stojí', 'kolik', 'ceny'],
      answer: `
        Ceny závisí na rozsahu projektu.<br><br>
        Kontaktujte nás pro nezávaznou kalkulaci:<br>
        📧 <a href="mailto:${client.email}">${client.email}</a>
      `.trim(),
    },

    // Přidej extra FAQ pokud existují
    ...(client.extraFaq || []),
  ];

  return {
    faqs,
    theme: {
      primaryColor: client.primaryColor,
    },
    branding: {
      title: 'Ahoj! 👋',
      subtitle: 'Jak vám mohu pomoci?',
      botName: 'Asistent',
      botAvatar: '🤖',
    },
    behavior: {
      showQuickReplies: true,
      quickReplies: [
        'Jaká je otevírací doba?',
        'Jak vás kontaktovat?',
        'Jaké služby nabízíte?',
      ],
      welcomeMessage: `Ahoj! 👋 Jsem virtuální asistent. Zeptejte se mě na cokoliv ohledně ${client.nazevFirmy}!`,
    },
    position: {
      placement: 'bottom-right',
      offsetX: 24,
      offsetY: 24,
    },
  };
}

// ========================================
// PŘÍKLAD POUŽITÍ
// ========================================

/*
import { generateConfig } from './config-generator';
import { FAQChatbot } from '../index';

// 1. Vyplníš údaje klienta
const config = generateConfig({
  nazevFirmy: 'Pekárna U Mlynáře',
  primaryColor: '#8B4513',
  telefon: '+420 777 888 999',
  email: 'info@pekarna.cz',
  adresa: {
    ulice: 'Chlební 42',
    mesto: 'Praha 1',
    psc: '110 00',
    mapaUrl: 'https://mapy.cz/pekarna',
  },
  oteviracka: {
    poPa: '6:00 - 18:00',
    sobota: '7:00 - 12:00',
    nedele: 'Zavřeno',
  },
  sluzby: [
    'Čerstvé pečivo',
    'Zákusky a dorty',
    'Káva s sebou',
    'Catering',
  ],
  // Volitelně - extra FAQ
  extraFaq: [
    {
      id: 'gluten',
      question: 'Máte bezlepkové výrobky?',
      keywords: ['bezlepkové', 'gluten', 'alergie', 'celiakie'],
      answer: 'Ano! Máme výběr bezlepkového pečiva - zeptejte se na prodejně.',
    },
  ],
});

// 2. Použiješ v aplikaci
<FAQChatbot {...config} />
*/
