import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { registerSchema, loginSchema, updatePasswordSchema, emailSchema } from '../src/validators/auth.schema';

describe('auth validators', () => {
  it('accepts a valid registration and lower-cases the email', () => {
    const out = registerSchema.parse({ name: 'Asha', email: 'Asha@Example.COM', password: 'secret1' });
    assert.equal(out.email, 'asha@example.com');
  });
  it('rejects short names, bad emails and short passwords', () => {
    assert.equal(registerSchema.safeParse({ name: 'A', email: 'a@b.co', password: 'secret1' }).success, false);
    assert.equal(registerSchema.safeParse({ name: 'Asha', email: 'nope', password: 'secret1' }).success, false);
    assert.equal(registerSchema.safeParse({ name: 'Asha', email: 'a@b.co', password: '123' }).success, false);
  });
  it('requires a non-empty login password', () => {
    assert.equal(loginSchema.safeParse({ email: 'a@b.co', password: '' }).success, false);
    assert.equal(loginSchema.safeParse({ email: 'a@b.co', password: 'x' }).success, true);
  });
  it('enforces the new password length on update', () => {
    assert.equal(updatePasswordSchema.safeParse({ currentPassword: 'x', newPassword: '12345' }).success, false);
    assert.equal(updatePasswordSchema.safeParse({ currentPassword: 'x', newPassword: '123456' }).success, true);
  });
  it('validates a standalone email', () => {
    assert.equal(emailSchema.safeParse({ email: 'bad' }).success, false);
    assert.equal(emailSchema.parse({ email: 'X@Y.io' }).email, 'x@y.io');
  });
});
