export const brandConfig = {
  name: 'TrustGuard',
  shortName: 'TrustGuard',
  tagline: "Know who you're dealing with before you pay.",
  taglineAlt: 'Trust what you verify.',
  description: 'Investigate businesses, sellers, and websites before making important decisions. Access available verification information, reported concerns, and evidence-backed insights in one place.',
  
  logo: {
    main: '/logo/trustguard-logo.svg',
    icon: '/logo/trustguard-icon.svg',
    favicon: '/favicon.ico',
    appleTouchIcon: '/apple-touch-icon.png',
  },
  
  colors: {
    primary: {
      navy: '#10172C',
      violet: '#7566E8',
      blue: '#4F8CFF',
    },
    secondary: {
      lavender: '#F5F3FF',
      lightGrey: '#F6F7FB',
    },
    neutral: {
      white: '#FFFFFF',
      darkText: '#182238',
      mutedText: '#667085',
    },
    semantic: {
      success: '#16A36A',
      warning: '#F59E0B',
      danger: '#DC3545',
      info: '#4F8CFF',
    },
  },
  
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontFamilyMono: 'JetBrains Mono, Fira Code, Consolas, monospace',
  },
  
  social: {
    twitter: 'https://twitter.com/trustguard',
    linkedin: 'https://linkedin.com/company/trustguard',
    github: 'https://github.com/trustguard',
  },
  
  contact: {
    email: 'hello@trustguard.example',
    supportEmail: 'support@trustguard.example',
  },
  
  legal: {
    companyName: 'TrustGuard Technologies Ltd.',
    registrationNumber: '[PENDING REGISTRATION]',
    address: '[PENDING ADDRESS]',
  },
} as const;

export type BrandConfig = typeof brandConfig;