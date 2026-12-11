// Keep the blocklist in this module so deployments do not depend on a
// separately packaged JSON file. Attribution: src/data/disposableEmailDomains.LICENSE.md.
export const DISPOSABLE_EMAIL_DOMAINS: readonly string[] = [
  '10minutemail.com',
  '10minutemail.net',
  '20minutemail.com',
  'courriel.fr.nf',
  'dispostable.com',
  'dropmail.me',
  'email-fake.com',
  'emailfake.com',
  'emailondeck.com',
  'fakeinbox.com',
  'fakemail.net',
  'getairmail.com',
  'getnada.com',
  'grr.la',
  'guerrillamail.biz',
  'guerrillamail.com',
  'guerrillamail.de',
  'guerrillamail.info',
  'guerrillamail.net',
  'guerrillamail.org',
  'guerrillamailblock.com',
  'inboxkitten.com',
  'jetable.fr.nf',
  'mail.gw',
  'mail.tm',
  'mailcatch.com',
  'maildrop.cc',
  'mailinator.com',
  'mailinator.net',
  'mailinator.org',
  'mailinator2.com',
  'mailnesia.com',
  'mailnull.com',
  'mintemail.com',
  'minuteinbox.com',
  'mohmal.com',
  'moncourrier.fr.nf',
  'monemail.fr.nf',
  'monmail.fr.nf',
  'mytrashmail.com',
  'nada.email',
  'sharklasers.com',
  'spam4.me',
  'spambog.com',
  'spambog.de',
  'spambog.ru',
  'temp-mail.org',
  'tempail.com',
  'tempinbox.com',
  'tempmailo.com',
  'throwawaymail.com',
  'trashmail.at',
  'trashmail.com',
  'trashmail.io',
  'trashmail.me',
  'trashmail.net',
  'trashmail.org',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
];

const blockedDomains = new Set(DISPOSABLE_EMAIL_DOMAINS);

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