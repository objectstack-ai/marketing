#!/usr/bin/env node
/**
 * The film library in content/videos/. Its README explains the folders, the
 * statuses and how a film gets published.
 *
 *   node scripts/videos.mjs index                              rebuild index.json and INDEX.md
 *   node scripts/videos.mjs check                              validate; fail if either is stale
 *   node scripts/videos.mjs release <film> <locale> <file>     upload, mark published
 *                                   [--poster <image>] [--poster-at <seconds>] [--dry-run]
 *
 * `release` needs ffmpeg, curl 7.75 or later, and R2_ACCOUNT_ID, R2_BUCKET,
 * R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { parse, parseDocument } from 'yaml';

const DEFAULT_ROOT = fileURLToPath(new URL('../content/videos/', import.meta.url));
export const MEDIA_BASE = 'https://media.objectos.ai';
export const LOCALES = ['zh-Hans', 'en'];
export const STATUSES = {
  production: '制作中',
  review: '待审',
  approved: '已通过',
  published: '已发布',
  retired: '已下架',
};
const VOICES = ['ai', 'human', 'none'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const subdirs = (dir) =>
  readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();

/** Reads every film and returns the index plus every problem found on the way. */
export function loadLibrary(root = DEFAULT_ROOT) {
  const problems = [];
  const categories = parse(readFileSync(path.join(root, 'categories.yaml'), 'utf8'));
  const films = [];
  const seen = new Map();
  const known = new Set(categories.map((c) => c.id));

  for (const dir of subdirs(root)) {
    if (!known.has(dir)) problems.push(`${dir}/: not a category in categories.yaml`);
  }
  for (const category of categories) {
    const categoryDir = path.join(root, category.id);
    if (!existsSync(categoryDir)) continue;
    for (const id of subdirs(categoryDir)) {
      const at = `${category.id}/${id}`;
      const metaFile = path.join(categoryDir, id, 'meta.yaml');
      if (!existsSync(metaFile)) {
        problems.push(`${at}: no meta.yaml`);
        continue;
      }
      const meta = parse(readFileSync(metaFile, 'utf8')) ?? {};
      const bad = (message) => problems.push(`${at}: ${message}`);
      if (meta.id !== id) bad(`id is "${meta.id}", expected the folder name`);
      if (seen.has(id)) bad(`the id is already used by ${seen.get(id)}`);
      seen.set(id, at);
      if (!VOICES.includes(meta.voice)) bad(`voice must be one of ${VOICES.join(', ')}`);
      if (!meta.recordedWith) bad('recordedWith (product and version on screen) is missing');
      const entries = Object.entries(meta.locales ?? {});
      if (entries.length === 0) bad('no locales');

      const locales = {};
      for (const [locale, film] of entries) {
        const wrong = (message) => bad(`${locale}: ${message}`);
        if (!LOCALES.includes(locale)) wrong(`unknown locale, expected ${LOCALES.join(' or ')}`);
        if (!Object.hasOwn(STATUSES, film?.status)) {
          wrong(`status must be one of ${Object.keys(STATUSES).join(', ')}`);
          continue;
        }
        for (const key of ['title', 'summary']) if (!film[key]) wrong(`${key} is missing`);
        if (film.status === 'published') {
          if (!DATE.test(film.publishedAt ?? '')) wrong('published without publishedAt (YYYY-MM-DD)');
          if (!(film.duration > 0)) wrong('published without a duration');
          if (!film.file?.url?.startsWith(`${MEDIA_BASE}/`)) wrong(`published without file.url on ${MEDIA_BASE}`);
          if (!existsSync(path.join(categoryDir, id, locale, 'poster.jpg'))) wrong('published without poster.jpg');
        }
        locales[locale] = film;
      }
      films.push({ id, category: category.id, voice: meta.voice, recordedWith: meta.recordedWith, locales });
    }
  }
  return { index: { categories, films }, problems };
}

export const renderJson = (index) => `${JSON.stringify(index, null, 2)}\n`;

export function renderMarkdown({ categories, films }) {
  const cell = (film, locale) => {
    const entry = film.locales[locale];
    return entry ? STATUSES[entry.status] : '未开始';
  };
  const lines = ['<!-- 由 scripts/videos.mjs 生成，不要手工修改。改 meta.yaml 后运行 npm run videos:index。 -->', '', '# 片单', ''];
  for (const category of categories) {
    const own = films.filter((film) => film.category === category.id);
    if (own.length === 0) continue;
    lines.push(`## ${category.title['zh-Hans']}`, '', '| 片名 | 中文 | 英文 | 发布日期 |', '| --- | --- | --- | --- |');
    for (const film of own) {
      const title = (film.locales['zh-Hans'] ?? Object.values(film.locales)[0]).title;
      const dates = LOCALES.map((l) => film.locales[l]?.publishedAt).filter(Boolean).sort();
      lines.push(`| [${title}](${category.id}/${film.id}/) | ${cell(film, 'zh-Hans')} | ${cell(film, 'en')} | ${dates[0] ?? ''} |`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

const outputs = (index, root) => [
  [path.join(root, 'index.json'), renderJson(index)],
  [path.join(root, 'INDEX.md'), renderMarkdown(index)],
];

function die(lines) {
  for (const line of [lines].flat()) console.error(`videos: ${line}`);
  process.exit(1);
}

function writeIndex(root) {
  const { index, problems } = loadLibrary(root);
  if (problems.length) die(problems);
  for (const [file, text] of outputs(index, root)) writeFileSync(file, text);
  return index;
}

const run = (command, args) => execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

/**
 * PUTs one file. Credentials go to curl on stdin, never in its arguments, where
 * any process on the machine could read them.
 */
export function putObject({ file, key, type, env = process.env, endpoint = `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com` }) {
  const config = [
    `user = "${env.R2_ACCESS_KEY_ID}:${env.R2_SECRET_ACCESS_KEY}"`,
    'aws-sigv4 = "aws:amz:auto:s3"',
    `upload-file = "${file}"`,
    `url = "${endpoint}/${env.R2_BUCKET}/${key}"`,
    'header = "x-amz-content-sha256: UNSIGNED-PAYLOAD"',
    `header = "Content-Type: ${type}"`,
    // The key carries the file's hash, so a new cut is a new address and an
    // address never changes its bytes.
    'header = "Cache-Control: public, max-age=31536000, immutable"',
  ].join('\n');
  execFileSync('curl', ['--silent', '--show-error', '--fail-with-body', '--retry', '3', '--config', '-'], {
    input: config,
    stdio: ['pipe', 'inherit', 'inherit'],
  });
}

function release(root, [filmId, locale, source], options) {
  if (!filmId || !locale || !source) die('usage: videos.mjs release <film> <locale> <file.mp4>');
  if (!existsSync(source)) die(`no such file: ${source}`);
  const { index, problems } = loadLibrary(root);
  if (problems.length) die(problems);
  const film = index.films.find((f) => f.id === filmId);
  const entry = film?.locales[locale];
  if (!entry) die(`${filmId} has no ${locale} entry`);
  // `published` is allowed so that a re-cut can replace the film on show.
  if (!['approved', 'published'].includes(entry.status)) {
    die(`${filmId} ${locale} is "${entry.status}" (${STATUSES[entry.status]}); only an approved film may be uploaded`);
  }
  const needed = ['R2_ACCOUNT_ID', 'R2_BUCKET', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY'];
  const missing = needed.filter((name) => !process.env[name]);
  if (missing.length && !options['dry-run']) die(`not set: ${missing.join(', ')}`);

  const work = mkdtempSync(path.join(tmpdir(), 'videos-'));
  try {
    const movie = path.join(work, 'film.mp4');
    const poster = path.join(work, 'poster.jpg');
    // The picture and sound are copied, never re-encoded (Jack, 2026-12-24:
    // 不要压缩). Only the container's index moves to the front, so that playback
    // starts before the download ends.
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', source, '-c', 'copy', '-movflags', '+faststart', movie]);
    const still = options.poster ? ['-i', options.poster] : ['-ss', options['poster-at'] ?? '1', '-i', source];
    run('ffmpeg', ['-y', '-loglevel', 'error', ...still, '-frames:v', '1', '-vf', 'scale=1600:-2', '-q:v', '3', poster]);

    const probe = (entries, ...select) => run('ffprobe', ['-v', 'error', ...select, '-show_entries', entries, '-of', 'csv=p=0', movie]).trim();
    const duration = Math.round(Number(probe('format=duration')));
    const [width, height] = probe('stream=width,height', '-select_streams', 'v:0').split(',').map(Number);
    const hash = createHash('sha256').update(readFileSync(movie)).digest('hex').slice(0, 10);
    const key = `${film.category}/${filmId}/${locale}/${hash}-${height}p.mp4`;
    const file = { url: `${MEDIA_BASE}/${key}`, width, height, bytes: statSync(movie).size };
    console.log(`${key} (${(file.bytes / 1e6).toFixed(1)} MB, ${duration} s)`);
    if (options['dry-run']) return console.log('dry run: nothing uploaded, no file changed');

    putObject({ file: movie, key, type: 'video/mp4' });
    const served = run('curl', ['--silent', '--show-error', '--fail', '--head', file.url]);
    const length = Number(/^content-length:\s*(\d+)/im.exec(served)?.[1]);
    if (length !== file.bytes) throw new Error(`${file.url} serves ${length} bytes, expected ${file.bytes}`);

    const localeDir = path.join(root, film.category, filmId, locale);
    mkdirSync(localeDir, { recursive: true });
    copyFileSync(poster, path.join(localeDir, 'poster.jpg'));
    const metaFile = path.join(root, film.category, filmId, 'meta.yaml');
    const doc = parseDocument(readFileSync(metaFile, 'utf8'));
    const at = (key) => ['locales', locale, key];
    doc.setIn(at('status'), 'published');
    // A re-cut keeps the date the film was first published.
    if (!entry.publishedAt) doc.setIn(at('publishedAt'), new Date().toISOString().slice(0, 10));
    doc.setIn(at('duration'), duration);
    doc.setIn(at('file'), doc.createNode(file));
    writeFileSync(metaFile, doc.toString({ lineWidth: 0 }));
    writeIndex(root);
    console.log(`${filmId} ${locale}: published`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { 'dry-run': { type: 'boolean' }, poster: { type: 'string' }, 'poster-at': { type: 'string' } },
  });
  const [command, ...args] = positionals;
  if (command === 'index') {
    console.log(`videos: ${writeIndex(DEFAULT_ROOT).films.length} films indexed`);
  } else if (command === 'check') {
    const { index, problems } = loadLibrary();
    for (const [file, text] of problems.length ? [] : outputs(index, DEFAULT_ROOT)) {
      if (!existsSync(file) || readFileSync(file, 'utf8') !== text) problems.push(`${path.basename(file)} is stale; run npm run videos:index`);
    }
    if (problems.length) die(problems);
    console.log(`videos: ${index.films.length} films, no problems`);
  } else if (command === 'release') {
    release(DEFAULT_ROOT, args, values);
  } else {
    die('usage: videos.mjs index | check | release <film> <locale> <file.mp4>');
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
