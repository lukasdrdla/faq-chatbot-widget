import type {
  FAQChatbotConfig,
  MergedConfig,
  BrandingConfig,
  ThemeConfig,
  PositionConfig,
  BehaviorConfig,
} from '../types';

/**
 * Výchozí konfigurace brandingu
 */
export const DEFAULT_BRANDING: BrandingConfig = {
  title: 'Ahoj! 👋',
  subtitle: 'Jak vám mohu pomoci?',
  botName: 'Asistent',
  botAvatar: '🤖',
};

/**
 * Výchozí konfigurace vzhledu
 */
export const DEFAULT_THEME: ThemeConfig = {
  primaryColor: '#007bff',
  backgroundColor: '#ffffff',
  userMessageColor: '#007bff',
  botMessageColor: '#f1f3f5',
  textColor: '#212529',
  fontFamily: 'system-ui, -apple-system, sans-serif',
  borderRadius: '16px',
};

/**
 * Výchozí konfigurace pozice
 */
export const DEFAULT_POSITION: PositionConfig = {
  placement: 'bottom-right',
  offsetX: 20,
  offsetY: 20,
};

/**
 * Výchozí konfigurace chování
 */
export const DEFAULT_BEHAVIOR: BehaviorConfig = {
  defaultOpen: false,
  showQuickReplies: true,
  quickReplies: [],
  placeholder: 'Napište svůj dotaz...',
  noMatchMessage: 'Bohužel jsem nenašel odpověď na váš dotaz. Zkuste to formulovat jinak nebo nás kontaktujte přímo.',
  typingDelay: 800,
  welcomeMessage: 'Ahoj! 👋 Jak vám mohu pomoci?',
};

/**
 * Sloučí částečnou konfiguraci s výchozími hodnotami
 */
export function mergeConfig(config: FAQChatbotConfig): MergedConfig {
  return {
    faqs: config.faqs,
    branding: {
      ...DEFAULT_BRANDING,
      ...config.branding,
    },
    theme: {
      ...DEFAULT_THEME,
      ...config.theme,
    },
    position: {
      ...DEFAULT_POSITION,
      ...config.position,
    },
    behavior: {
      ...DEFAULT_BEHAVIOR,
      ...config.behavior,
    },
  };
}

/**
 * Vygeneruje CSS proměnné z theme konfigurace
 */
export function generateCSSVariables(theme: ThemeConfig): Record<string, string> {
  return {
    '--faq-primary': theme.primaryColor,
    '--faq-bg': theme.backgroundColor || DEFAULT_THEME.backgroundColor!,
    '--faq-user-msg': theme.userMessageColor || theme.primaryColor,
    '--faq-bot-msg': theme.botMessageColor || DEFAULT_THEME.botMessageColor!,
    '--faq-text': theme.textColor || DEFAULT_THEME.textColor!,
    '--faq-font': theme.fontFamily || DEFAULT_THEME.fontFamily!,
    '--faq-radius': theme.borderRadius || DEFAULT_THEME.borderRadius!,
  };
}

/**
 * Vygeneruje CSS pro pozicování widgetu
 */
export function getPositionStyles(position: PositionConfig): React.CSSProperties {
  const styles: React.CSSProperties = {
    position: 'fixed',
    zIndex: 9999,
  };

  const offsetX = position.offsetX ?? DEFAULT_POSITION.offsetX;
  const offsetY = position.offsetY ?? DEFAULT_POSITION.offsetY;

  switch (position.placement) {
    case 'bottom-right':
      styles.bottom = offsetY;
      styles.right = offsetX;
      break;
    case 'bottom-left':
      styles.bottom = offsetY;
      styles.left = offsetX;
      break;
    case 'top-right':
      styles.top = offsetY;
      styles.right = offsetX;
      break;
    case 'top-left':
      styles.top = offsetY;
      styles.left = offsetX;
      break;
  }

  return styles;
}

/**
 * Validuje konfiguraci (základní kontrola)
 */
export function validateConfig(config: unknown): config is FAQChatbotConfig {
  if (!config || typeof config !== 'object') return false;

  const c = config as Record<string, unknown>;

  // faqs musí být pole
  if (!Array.isArray(c.faqs)) return false;

  // Každá FAQ musí mít id, question, keywords a answer
  for (const faq of c.faqs) {
    if (!faq || typeof faq !== 'object') return false;
    const f = faq as Record<string, unknown>;
    if (typeof f.id !== 'string') return false;
    if (typeof f.question !== 'string') return false;
    if (!Array.isArray(f.keywords)) return false;
    if (typeof f.answer !== 'string') return false;
  }

  return true;
}
