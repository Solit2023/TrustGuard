const BLOCKED_IP_RANGES = [
  /^127\./,
  /^10\./,
  /^172\.(1[6-9]|2[0-9]|3[0-1])\./,
  /^192\.168\./,
  /^169\.254\./,
  /^::1$/,
  /^fe80::/,
  /^fc00:/,
  /^fd00:/,
];

const BLOCKED_HOSTNAMES = [
  'localhost',
  'localhost.localdomain',
  '169.254.169.254',
  '[::1]',
];

export function isPrivateIp(ip: string): boolean {
  return BLOCKED_IP_RANGES.some(range => range.test(ip));
}

export function isBlockedHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return BLOCKED_HOSTNAMES.some(blocked => lower === blocked || lower.endsWith('.' + blocked));
}

export async function resolveHostname(hostname: string): Promise<string[]> {
  try {
    const { default: dns } = await import('dns/promises');
    const records = await dns.resolve4(hostname);
    return records;
  } catch {
    return [];
  }
}

export async function isSafeUrl(url: string): Promise<{ safe: boolean; reason?: string }> {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { safe: false, reason: 'Invalid URL format' };
  }

  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return { safe: false, reason: 'Only HTTP/HTTPS protocols allowed' };
  }

  const hostname = parsed.hostname;

  if (isBlockedHostname(hostname)) {
    return { safe: false, reason: 'Blocked hostname' };
  }

  const ips = await resolveHostname(hostname);
  for (const ip of ips) {
    if (isPrivateIp(ip)) {
      return { safe: false, reason: 'Resolves to private IP address' };
    }
  }

  return { safe: true };
}

export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{4,10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

export function validateBusinessRegistrationNumber(number: string, countryCode: string): boolean {
  const patterns: Record<string, RegExp> = {
    KE: /^[A-Z]{2,3}\/\d{4,6}\/\d{4}$/,
    US: /^\d{2}-\d{7}$/,
    GB: /^\d{8}$/,
    ZA: /^\d{4}\/\d{6}\/\d{2}\/\d{2}$/,
  };
  const pattern = patterns[countryCode];
  if (!pattern) return true;
  return pattern.test(number);
}

export function rateLimitKey(identifier: string, action: string): string {
  return `ratelimit:${action}:${identifier}`;
}