import domains from '@/data/disposableEmailDomains.json';

const blockedDomains = new Set(domains);

export const DISPOSABLE_EMAIL_MESSAGE = 'Disposable email addresses are not allowed. Please use a regular email address.';

/** Match entire domains and their subdomains, never similar-looking names. */
export function isDisposableEmail(email: string): boolean {
  const parts = email.trim().toLowerCase().split('@');
  if (parts.length !== 2) return false;
  let domain = parts[1].replace(/\.+$/, '');
  while (domain) {
    if (blockedDomains.has(domain)) return true;
    const dot = domain.indexOf('.');
    if (dot === -1) break;
    domain = domain.slice(dot + 1);
  }
  return false;
}