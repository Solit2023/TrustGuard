import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'KES', locale = 'en-KE') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount / 100);
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions) {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  return new Intl.DateTimeFormat('en-KE', options || defaultOptions).format(new Date(date));
}

export function formatDateTime(date: string | Date) {
  return formatDate(date, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelativeTime(date: string | Date) {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
}

export function truncate(str: string, length: number) {
  if (str.length <= length) return str;
  return str.slice(0, length).trim() + '...';
}

export function slugify(str: string) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generateId() {
  return crypto.randomUUID();
}

export function isValidUrl(url: string) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function normalizeUrl(url: string) {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return 'https://' + url;
  }
  return url;
}

export function getDomain(url: string) {
  try {
    return new URL(normalizeUrl(url)).hostname;
  } catch {
    return null;
  }
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getVerificationStatusColor(status: string) {
  const colors: Record<string, string> = {
    verified: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    corroborated: 'bg-blue-100 text-blue-800 border-blue-200',
    submitted: 'bg-violet-100 text-violet-800 border-violet-200',
    reported: 'bg-amber-100 text-amber-800 border-amber-200',
    unverified: 'bg-gray-100 text-gray-800 border-gray-200',
    unavailable: 'bg-slate-100 text-slate-800 border-slate-200',
    under_review: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  };
  return colors[status] || colors.unverified;
}

export function getVerificationStatusLabel(status: string) {
  const labels: Record<string, string> = {
    verified: 'Verified',
    corroborated: 'Corroborated',
    submitted: 'Submitted by Business',
    reported: 'User Reported',
    unverified: 'Unverified',
    unavailable: 'Unavailable',
    under_review: 'Under Review',
  };
  return labels[status] || 'Unknown';
}

export function getRiskSeverityColor(severity: string) {
  const colors: Record<string, string> = {
    info: 'bg-blue-100 text-blue-800 border-blue-200',
    warning: 'bg-amber-100 text-amber-800 border-amber-200',
    concern: 'bg-orange-100 text-orange-800 border-orange-200',
    critical: 'bg-red-100 text-red-800 border-red-200',
  };
  return colors[severity] || colors.info;
}

export function getRiskSeverityIcon(severity: string) {
  const icons: Record<string, string> = {
    info: 'info',
    warning: 'alert-triangle',
    concern: 'alert-circle',
    critical: 'alert-octagon',
  };
  return icons[severity] || 'info';
}

export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), ms);
  };
}