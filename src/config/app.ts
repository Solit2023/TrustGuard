export const appConfig = {
  name: 'TrustGuard',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 50,
  },
  
  search: {
    minQueryLength: 2,
    debounceMs: 300,
    maxResults: 20,
  },
  
  investigation: {
    maxSavedPerUser: 100,
    maxHistoryPerUser: 500,
    defaultConfidenceThreshold: 'medium',
  },
  
  fileUpload: {
    maxSizeBytes: 10 * 1024 * 1024,
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'text/plain'],
    allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp', '.pdf', '.txt'],
  },
  
  features: {
    enableBusinessRegistration: true,
    enableWebsiteInvestigation: true,
    enableReporting: true,
    enableBusinessClaims: true,
    enablePublicProfiles: true,
    enableApiAccess: false,
    enableTeamManagement: false,
  },
  
  rateLimits: {
    auth: { requests: 10, windowMs: 60 * 1000 },
    search: { requests: 30, windowMs: 60 * 1000 },
    investigation: { requests: 20, windowMs: 60 * 1000 },
    report: { requests: 5, windowMs: 60 * 1000 },
    api: { requests: 100, windowMs: 60 * 1000 },
  },
  
  session: {
    maxAge: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  
  countries: {
    default: 'KE',
    supported: ['KE'],
  },
  
  currencies: {
    default: 'KES',
    supported: ['KES', 'USD', 'EUR', 'GBP'],
  },
  
  timezones: {
    default: 'Africa/Nairobi',
  },
} as const;

export type AppConfig = typeof appConfig;