import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { countWords, BIO_MAX_WORDS } from '../src/utils/wordCount';
import { attachmentDownloadBasename, parseAndValidateFileTitles } from '../src/utils/documentFileTitles';
import { profilePicturePublicUrl, stripProfilePictureKey } from '../src/utils/profilePictureUrl';
import { hashPassword, comparePassword } from '../src/utils/password';
import ServerError from '../src/utils/serverError';

describe('countWords', () => {
  it('returns 0 for empty or whitespace-only input', () => {
    assert.equal(countWords(''), 0);
    assert.equal(countWords('   \n\t '), 0);
  });
  it('counts runs of non-whitespace, treating line breaks as separators', () => {
    assert.equal(countWords('hello world'), 2);
    assert.equal(countWords('  one\ntwo\r\n  three  '), 3);
  });
  it('exposes the bio word limit', () => {
    assert.equal(BIO_MAX_WORDS, 100);
  });
});

describe('attachmentDownloadBasename', () => {
  it('uses the title plus the extension of the storage key', () => {
    assert.equal(attachmentDownloadBasename('Lab Report', 'uploads/abc123.pdf'), 'Lab_Report.pdf');
  });
  it('replaces unsafe filename characters and collapses underscores', () => {
    assert.equal(attachmentDownloadBasename('a/b\\c?d  e', 'x.docx'), 'a_b_c_d_e.docx');
  });
  it('falls back to "file" for an empty title', () => {
    assert.equal(attachmentDownloadBasename('   ', 'k.png'), 'file.png');
  });
  it('truncates long titles to 120 characters', () => {
    const out = attachmentDownloadBasename('x'.repeat(300), 'k.txt');
    assert.equal(out, 'x'.repeat(120) + '.txt');
  });
});

describe('parseAndValidateFileTitles', () => {
  it('accepts one trimmed title per file', () => {
    assert.deepEqual(parseAndValidateFileTitles('[" A ","B"]', 2), { ok: true, titles: ['A', 'B'] });
  });
  it('requires at least one file', () => {
    assert.equal(parseAndValidateFileTitles('[]', 0).ok, false);
  });
  it('rejects missing, non-string, invalid JSON and non-array input', () => {
    for (const raw of [undefined, null, '', 5, '{bad', '{"a":1}']) {
      assert.equal(parseAndValidateFileTitles(raw, 1).ok, false, `input ${String(raw)}`);
    }
  });
  it('rejects a count mismatch', () => {
    const r = parseAndValidateFileTitles('["a"]', 2);
    assert.deepEqual(r, { ok: false, message: 'file_titles must have exactly 2 entries (one per file)' });
  });
  it('rejects blank and over-long titles', () => {
    assert.deepEqual(parseAndValidateFileTitles('["  "]', 1), { ok: false, message: 'Title is required for file 1' });
    assert.deepEqual(parseAndValidateFileTitles(JSON.stringify(['y'.repeat(51)]), 1), {
      ok: false,
      message: 'Title for file 1 cannot exceed 50 characters',
    });
  });
});

describe('profile picture URLs', () => {
  it('returns null for an empty key and encodes real keys', () => {
    assert.equal(profilePicturePublicUrl(null), null);
    assert.equal(profilePicturePublicUrl(''), null);
    assert.equal(profilePicturePublicUrl('a b/c.png'), '/files/avatars/a%20b%2Fc.png');
  });
  it('replaces storage keys with public URLs on a row', () => {
    const out = stripProfilePictureKey({ id: 1, profile_picture_key: 'p.png', university_logo_key: null });
    assert.deepEqual(out, { id: 1, profile_picture_url: '/files/avatars/p.png', university_logo_url: null });
  });
});

describe('password hashing', () => {
  it('hashes and verifies a password', async () => {
    const hash = await hashPassword('s3cret!');
    assert.notEqual(hash, 's3cret!');
    assert.equal(await comparePassword('s3cret!', hash), true);
    assert.equal(await comparePassword('wrong', hash), false);
  });
});

describe('ServerError', () => {
  it('carries code, message and status (default 400)', () => {
    const e = new ServerError('NOT_FOUND', 'missing');
    assert.ok(e instanceof Error);
    assert.equal(e.name, 'ServerError');
    assert.equal(e.code, 'NOT_FOUND');
    assert.equal(e.statusCode, 400);
    assert.equal(new ServerError('X', 'y', 404).statusCode, 404);
  });
});
