import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { createClient } from '@osdk/client';
import { GitRepo, GitWorktree } from './sdk/index.js';

const root = new URL('../', import.meta.url);
const source = new URL('yataverse/src/osdk/', root);
const ontologyRid = 'ri.ontology.yataverse.ontology.storage-worktree';
const syntheticCredential = 'synthetic-fixture-only'.padEnd(43, '-');

test('generated Worktrees SDK reads the pinned v1 loopback contract', async () => {
  const { loadModels } = await import(new URL('models.mts', source).href);
  const { fromMakerIr } = await import(new URL('model.mts', source).href);
  const { startOsdkServer } = await import(new URL('server.mts', source).href);
  const [model] = loadModels(['storage-worktree']);
  assert.equal(model.rid, ontologyRid);

  const ir = JSON.parse(await readFile(new URL('ontology.ir.json', root), 'utf8'));
  const projection = fromMakerIr(ir, {
    id: model.id,
    displayName: model.displayName,
    description: model.description,
    source: model.source,
  });
  for (const name of ['GitRepo', 'GitWorktree']) {
    const actual = model.objectTypes[name];
    const expected = projection.objectTypes[name];
    assert.equal(actual.primaryKey, expected.primaryKey);
    for (const property of Object.keys(expected.properties)) {
      assert.deepEqual(actual.properties[property]?.dataType, expected.properties[property].dataType);
    }
  }
  assert.equal(projection.links.length, 2);
  for (const link of projection.links) {
    assert.deepEqual(model.links.find((actual: typeof link) => actual.apiName === link.apiName && actual.sourceType === link.sourceType), link);
  }

  const server = await startOsdkServer({ models: [model], token: syntheticCredential, seed: false });
  try {
    assert.match(server.url, /^http:\/\/127\.0\.0\.1:\d+\/$/);
    assert.notEqual(server.port, 8788);
    server.stores.get(model.id).replaceAll({
      GitRepo: [{ repoId: 'repo-1', commonDir: '/synthetic/repo/.git' }],
      GitWorktree: [
        { worktreeId: 'wt-1', repoId: 'repo-1', path: '/synthetic/main', branch: 'main', active: true },
        { worktreeId: 'wt-2', repoId: 'repo-1', path: '/synthetic/detached', active: false },
      ],
    });
    const client = createClient(server.url, ontologyRid, async () => syntheticCredential);
    const worktrees = client(GitWorktree);
    const first = await worktrees.fetchPage({ $pageSize: 1 });
    assert.equal(first.data[0].worktreeId, 'wt-1');
    assert.ok(first.nextPageToken);
    const second = await worktrees.fetchPage({ $pageSize: 1, $nextPageToken: first.nextPageToken });
    assert.equal(second.data[0].worktreeId, 'wt-2');
    const active = worktrees.where({ active: true });
    assert.deepEqual((await active.fetchPage()).data.map((row) => row.path), ['/synthetic/main']);
    assert.equal((await active.aggregate({ $select: { $count: 'unordered' } })).$count, 1);

    const worktree = await worktrees.fetchOne('wt-1');
    assert.equal((await worktree.$link.repo.fetchOne()).repoId, 'repo-1');
    const repo = await client(GitRepo).fetchOne('repo-1');
    assert.deepEqual((await repo.$link.worktrees.fetchPage()).data.map((row) => row.worktreeId), ['wt-1', 'wt-2']);
    await assert.rejects(worktrees.fetchOne('missing'));

    // Use the production native projection and ensure the resident emits
    // the exact wire shape the Rust decoder consumes.
    const projectedPath = `api/v2/ontologies/${ontologyRid}/objects/GitWorktree?select=worktreeId,path,branch,headSha,active&excludeRid=true&pageSize=100`;
    const url = new URL(projectedPath, server.url);
    assert.equal((await fetch(url)).status, 401);
    assert.equal((await fetch(url, { headers: { authorization: 'Bearer invalid-fixture' } })).status, 401);
    const response = await fetch(url, { headers: { authorization: `Bearer ${syntheticCredential}` } });
    assert.equal(response.status, 200);
    const page = await response.json();
    assert.equal(page.totalCount, '2');
    assert.equal(page.nextPageToken, undefined);
    assert.deepEqual(page.data, [
      { __apiName: 'GitWorktree', __primaryKey: 'wt-1', __title: '/synthetic/main', worktreeId: 'wt-1', path: '/synthetic/main', branch: 'main', active: true },
      { __apiName: 'GitWorktree', __primaryKey: 'wt-2', __title: '/synthetic/detached', worktreeId: 'wt-2', path: '/synthetic/detached', active: false },
    ]);
  } finally {
    await server.close();
  }
});

test('WebView capability allows only the existing host command', async () => {
  const app = process.env.ITONAMI_APP;
  assert.ok(app, 'ITONAMI_APP must point to the Itonami app/ directory');
  const native = pathToFileURL(`${app}/src-tauri/`);
  const { permissions } = JSON.parse(await readFile(new URL('capabilities/main.json', native), 'utf8'));
  assert.deepEqual(permissions, ['allow-awai-host-info']);
  const config = JSON.parse(await readFile(new URL('tauri.conf.json', native), 'utf8'));
  const csp: string = config.app.security.csp;
  const connect = csp.split(';').find((value) => value.trim().startsWith('connect-src'));
  assert.ok(connect);
  assert.deepEqual(connect.trim().split(/\s+/), [
    'connect-src', "'self'", 'ipc:', 'http://ipc.localhost', 'https://21mbp.tail110d8b.ts.net:8443',
  ]);
});
