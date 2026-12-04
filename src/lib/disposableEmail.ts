import domains from '@/data/disposableEmailDomains.json';

const blockedDomains = new Set<string>(domains);

export const DISPOSABLE_EMAIL_MESSAGE = 'Disposable email addresses are not allowed. Please use a regular email address.';

export function isDisposableEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  const parts = normalized.split('@');
  if (parts.length !== 2 || !parts[0]) return false;
  let domain = parts[1].replace(/\.+$/, '');
  while (domain) {
    if (blockedDomains.has(domain)) return true;
    const separator = domain.indexOf('.');
    if (separator < 0) return false;
    domain = domain.slice(separator + 1);
  }
  return false;
}