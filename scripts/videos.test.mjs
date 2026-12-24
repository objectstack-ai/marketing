import assert from 'node:assert/strict';
import { createHash, createHmac } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { loadLibrary, renderMarkdown } from './videos.mjs';

const root = mkdtempSync(path.join(tmpdir(), 'library-'));
after(() => rmSync(root, { recursive: true, force: true }));
writeFileSync(path.join(root, 'categories.yaml'), '- id: shorts\n  title: { en: Shorts, zh-Hans: 短片 }\n');

function film(id, body) {
  mkdirSync(path.join(root, 'shorts', id, 'zh-Hans'), { recursive: true });
  writeFileSync(path.join(root, 'shorts', id, 'meta.yaml'), `id: ${id}\nvoice: ai\nrecordedWith: HotCRM 7.1.0\nlocales:\n  zh-Hans: ${body}\n`);
}

test('each language carries its own status, and a missing one reads as not started', () => {
  film('one', '{ status: review, title: 一, summary: 简介 }');
  const { index, problems } = loadLibrary(root);
  assert.deepEqual(problems, []);
  assert.match(renderMarkdown(index), /\| \[一\]\(shorts\/one\/\) \| 待审 \| 未开始 \|/);
});

test('a film cannot be marked published by hand without its file', () => {
  film('two', '{ status: published, title: 二, summary: 简介 }');
  const { problems } = loadLibrary(root);
  for (const part of ['publishedAt', 'duration', 'file.url', 'poster.jpg']) {
    assert.ok(problems.some((p) => p.startsWith('shorts/two') && p.includes(part)), part);
  }
  rmSync(path.join(root, 'shorts', 'two'), { recursive: true });
});

test('an upload carries the right body and a signature the secret verifies', async () => {
  const seen = await new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const chunks = [];
      req.on('data', (chunk) => chunks.push(chunk));
      req.on('end', () => {
        res.end();
        server.close();
        resolve({ method: req.method, url: req.url, headers: req.headers, body: Buffer.concat(chunks) });
      });
    }).listen(0, '127.0.0.1', () => {
      const file = path.join(root, 'film.mp4');
      writeFileSync(file, 'film bytes');
      const code = `import { putObject } from ${JSON.stringify(new URL('./videos.mjs', import.meta.url).href)};
        putObject({ file: ${JSON.stringify(file)}, key: 'shorts/one/zh-Hans/a-1080p.mp4', type: 'video/mp4', endpoint: 'http://127.0.0.1:${server.address().port}',
          env: { R2_BUCKET: 'films', R2_ACCESS_KEY_ID: 'test-id', R2_SECRET_ACCESS_KEY: 'test-secret' } });`;
      spawn(process.execPath, ['--input-type=module', '-e', code], { stdio: 'inherit', env: { ...process.env, NO_PROXY: '127.0.0.1', no_proxy: '127.0.0.1' } })
        .on('exit', (status) => status && reject(new Error(`upload exited ${status}`)));
    });
  });

  assert.equal(seen.method, 'PUT');
  assert.equal(seen.url, '/films/shorts/one/zh-Hans/a-1080p.mp4');
  assert.equal(seen.body.toString(), 'film bytes');
  assert.equal(seen.headers['cache-control'], 'public, max-age=31536000, immutable');

  // Signature Version 4, worked out here from what the server received.
  const [, scope, signedHeaders, signature] = /Credential=test-id\/([^,]+),\s*SignedHeaders=([^,]+),\s*Signature=([0-9a-f]+)/.exec(seen.headers.authorization);
  const sha = (text) => createHash('sha256').update(text).digest('hex');
  const hmac = (key, text) => createHmac('sha256', key).update(text).digest();
  const canonical = ['PUT', seen.url, '', ...signedHeaders.split(';').map((h) => `${h}:${seen.headers[h].trim()}`), '', signedHeaders, 'UNSIGNED-PAYLOAD'].join('\n');
  const [date, region, service, end] = scope.split('/');
  assert.deepEqual([region, service, end], ['auto', 's3', 'aws4_request']);
  const key = [date, region, service, end].reduce(hmac, 'AWS4test-secret');
  assert.equal(signature, hmac(key, ['AWS4-HMAC-SHA256', seen.headers['x-amz-date'], scope, sha(canonical)].join('\n')).toString('hex'));
});

test('a film that has not been approved is refused before anything is uploaded', () => {
  const script = new URL('./videos.mjs', import.meta.url).pathname;
  const { index } = loadLibrary();
  const waiting = index.films.find((f) => f.locales['zh-Hans']?.status === 'review');
  if (!waiting) return;
  assert.throws(
    () => execFileSync(process.execPath, [script, 'release', waiting.id, 'zh-Hans', script], { stdio: 'pipe' }),
    (error) => /only an approved film may be uploaded/.test(error.stderr.toString()),
  );
});
