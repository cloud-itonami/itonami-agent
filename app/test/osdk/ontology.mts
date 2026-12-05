import { defineLink, defineObject } from '@osdk/maker';

// The projected storage-worktree v1 contract, including the foreign key
// needed to exercise the resident's existing links.
const string = { type: 'string' } as const;
const gitRepo = defineObject({
  apiName: 'GitRepo',
  displayName: 'Git Repo',
  pluralDisplayName: 'Git Repos',
  primaryKeyPropertyApiName: 'repoId',
  titlePropertyApiName: 'commonDir',
  properties: { repoId: string, commonDir: string },
});
const gitWorktree = defineObject({
  apiName: 'GitWorktree',
  displayName: 'Git Worktree',
  pluralDisplayName: 'Git Worktrees',
  primaryKeyPropertyApiName: 'worktreeId',
  titlePropertyApiName: 'path',
  properties: {
    worktreeId: string,
    repoId: string,
    path: string,
    branch: string,
    headSha: string,
    active: { type: 'boolean' },
  },
});

defineLink({
  apiName: 'repo-worktrees',
  one: { object: gitRepo, metadata: { apiName: 'worktrees' } },
  toMany: { object: gitWorktree, metadata: { apiName: 'repo' } },
  manyForeignKeyProperty: 'repoId',
});
