import { describe, test } from 'node:test';
import { strict as assert } from 'node:assert';
import domains from '../data/disposableEmailDomains.json';
import { isDisposableEmail } from './disposableEmail';

describe('disposable email registration policy', () => {
  test('known disposable domains are blocked', () => {
    for (const domain of domains) assert.equal(isDisposableEmail(`student@${domain}`), true, domain);
    assert.equal(isDisposableEmail('student@mailinator.com'), true);
    assert.equal(isDisposableEmail('student@10minutemail.com'), true);
    assert.equal(isDisposableEmail('student@yopmail.com'), true);
  });
  test('case, whitespace, aliases and subdomains cannot bypass blocking', () => {
    assert.equal(isDisposableEmail(' Student+quiz@MAILINATOR.COM '), true);
    assert.equal(isDisposableEmail('student@inbox.mailinator.com'), true);
    assert.equal(isDisposableEmail('student@mailinator.com.'), true);
  });
  test('regular personal, school and custom email domains remain allowed', () => {
    for (const email of ['student@gmail.com', 'student@outlook.com', 'student@yahoo.com', 'student@proton.me', 'student@school.edu.rw', 'owner@smartmindz.site']) {
      assert.equal(isDisposableEmail(email), false, email);
    }
  });
  test('similar domain names are not wrongly blocked', () => {
    assert.equal(isDisposableEmail('student@notmailinator.com'), false);
    assert.equal(isDisposableEmail('student@mailinator.com.example.org'), false);
  });
});