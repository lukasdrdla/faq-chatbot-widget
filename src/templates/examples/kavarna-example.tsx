/**
 * ========================================
 * PŘÍKLAD: Kavárna U Kočky
 * ========================================
 *
 * Ukázka jak rychle nastavit chatbota pro klienta
 */

import React from 'react';
import { FAQChatbot } from '../../index';
import { generateConfig } from '../config-generator';

// Vyplníš údaje klienta - to je vše!
const kavarnaConfig = generateConfig({
  nazevFirmy: 'Kavárna U Kočky',
  primaryColor: '#6F4E37', // Kávová hnědá

  telefon: '+420 777 123 456',
  email: 'info@kavarnaukocky.cz',

  adresa: {
    ulice: 'Kočičí 7',
    mesto: 'Praha 2 - Vinohrady',
    psc: '120 00',
    mapaUrl: 'https://mapy.cz/kavarna-u-kocky',
  },

  oteviracka: {
    poPa: '8:00 - 20:00',
    sobota: '9:00 - 21:00',
    nedele: '10:00 - 18:00',
  },

  sluzby: [
    'Výběrová káva',
    'Domácí zákusky',
    'Snídaňové menu',
    'Pracovní prostor s Wi-Fi',
    'Pronájem pro akce',
  ],

  // Extra FAQ specifické pro kavárnu
  extraFaq: [
    {
      id: 'wifi',
      question: 'Máte Wi-Fi?',
      keywords: ['wifi', 'internet', 'připojení', 'heslo'],
      answer: '📶 Ano! Heslo k Wi-Fi je <strong>kavaukocky2024</strong>',
    },
    {
      id: 'vegan',
      question: 'Máte veganské možnosti?',
      keywords: ['vegan', 'veganské', 'rostlinné', 'mléko'],
      answer: `
        🌱 Samozřejmě!<br>
        • Rostlinná mléka (ovesné, sójové, mandlové)<br>
        • Veganské zákusky<br>
        • Bezlepkové dezerty
      `,
    },
    {
      id: 'reservation',
      question: 'Můžu si rezervovat stůl?',
      keywords: ['rezervace', 'stůl', 'místo', 'zarezervovat'],
      answer: `
        Rezervace přijímáme telefonicky nebo emailem:<br>
        📞 +420 777 123 456<br>
        📧 rezervace@kavarnaukocky.cz
      `,
    },
    {
      id: 'events',
      question: 'Pořádáte akce?',
      keywords: ['akce', 'události', 'koncert', 'večer', 'program'],
      answer: `
        🎵 Ano! Každý pátek živá hudba od 19:00<br>
        📚 Knižní klub každou středu<br><br>
        Sledujte náš Instagram pro aktuální program!
      `,
    },
  ],
});

/**
 * Komponenta pro web kavárny
 */
export function KavarnaChat() {
  return <FAQChatbot {...kavarnaConfig} />;
}

// ========================================
// POUŽITÍ VE STRÁNCE
// ========================================

/*
// pages/index.tsx nebo app/page.tsx

import { KavarnaChat } from '@/components/KavarnaChat';

export default function HomePage() {
  return (
    <main>
      <h1>Kavárna U Kočky</h1>
      <p>Nejlepší káva ve městě...</p>

      {/* Chat widget se zobrazí v rohu */}
      <KavarnaChat />
    </main>
  );
}
*/
