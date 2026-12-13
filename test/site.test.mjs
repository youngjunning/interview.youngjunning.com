import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', 'chapters/01-model-request.html', 'chapters/02-rag-evidence.html'];

for (const page of pages) {
  test(`${page} has working local links and anchors`, () => {
    const html = readFileSync(join(root, page), 'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'duplicate HTML id');

    for (const [, href] of html.matchAll(/\bhref="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const [path, fragment] = href.split('#');
      const targetPath = !path ? join(root, page) : path.startsWith('/') ? join(root, path) : resolve(root, dirname(page), path);
      const target = path.endsWith('/') ? join(targetPath, 'index.html') : targetPath;
      assert.ok(existsSync(target), `${page}: missing ${href}`);
      if (fragment) {
        const targetHtml = readFileSync(target, 'utf8');
        assert.ok(targetHtml.includes(`id="${fragment}"`), `${page}: missing anchor ${href}`);
      }
    }
  });
}

test('the pilot contains two distinct chapters', () => {
  const index = readFileSync(join(root, 'index.html'), 'utf8');
  const first = readFileSync(join(root, pages[1]), 'utf8');
  const second = readFileSync(join(root, pages[2]), 'utf8');
  assert.match(index, /一次模型请求/);
  assert.match(index, /RAG 答案/);
  assert.equal((first.match(/<details class="qa">/g) || []).length, 5);
  assert.equal((second.match(/<details class="qa">/g) || []).length, 5);
});
