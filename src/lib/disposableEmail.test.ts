import { describe, test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import domains from '../data/disposableEmailDomains.json';
import { isDisposableEmail } from './disposableEmail';

describe('disposable registration addresses', () => {
  test('known disposable domains are rejected', () => {
    for (const domain of domains) assert.equal(isDisposableEmail(`student@${domain}`), true, domain);
    assert.equal(isDisposableEmail('student@mailinator.com'), true);
    assert.equal(isDisposableEmail('student@10minutemail.com'), true);
    assert.equal(isDisposableEmail('student@guerrillamail.com'), true);
  });
  test('uppercase, spaces, aliases and disposable subdomains cannot bypass the check', () => {
    for (const address of [' Student+study@MAILINATOR.COM ', 'student@quiz.mailinator.com', 'student@mailinator.com.']) {
      assert.equal(isDisposableEmail(address), true, address);
    }
  });
  test('regular providers and distinct custom domains remain allowed', () => {
    for (const address of ['student@gmail.com', 'student@outlook.com', 'student@yahoo.com', 'student@school.rw', 'student@notmailinator.com', 'student@mailinator.com.school.rw']) {
      assert.equal(isDisposableEmail(address), false, address);
    }
  });
  test('invalid addresses are left to normal email validation', () => {
    assert.equal(isDisposableEmail(''), false);
    assert.equal(isDisposableEmail('mailinator.com'), false);
    assert.equal(isDisposableEmail('student@@mailinator.com'), false);
  });
  test('client and server start with exactly the same blocked domains', () => {
    const migration = readFileSync('drizzle/migrations/0005_block_disposable_registration_domains.sql', 'utf8');
    const seed = migration.split('INSERT INTO public.disposable_email_domains (domain) VALUES')[1]?.split(';')[0];
    assert.ok(seed);
    const serverDomains = [...seed.matchAll(/\('([^']+)'\)/g)].map(match => match[1]).sort();
    assert.deepEqual(serverDomains, [...domains].sort());
  });
});