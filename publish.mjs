// Publish the tested output from an isolated worktree, without switching the source branch.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
if (git('status', '--porcelain'))
  throw Error('Commit source changes before publishing.')
const source = git('rev-parse', '--short', 'HEAD')
const ref = 'refs/heads/gh-pages'
const upstream = git('ls-remote', '--heads', 'origin', ref)
if (upstream) git('fetch', 'origin', ref)
const dir = mkdtempSync(join(tmpdir(), 'portfolio-pages-'))
const checkout = join(dir, 'pages')
try {
  git('worktree', 'add', '--detach', checkout, upstream ? 'FETCH_HEAD' : 'HEAD')
  const run = (...args) => git('-C', checkout, ...args)
  const tracked = run('ls-files', '-z')
    .split('\0')
    .filter((name) => name && name !== 'CNAME')
  if (tracked.length) run('rm', '-q', '-f', '--', ...tracked)
  cpSync('dist', checkout, { recursive: true })
  run('add', '--all')
  if (run('status', '--porcelain')) {
    const parent = upstream ? ['-p', run('rev-parse', 'HEAD')] : []
    const commit = run(
      'commit-tree',
      run('write-tree'),
      ...parent,
      '-m',
      'Publish portfolio from ' + source,
    )
    run('push', 'origin', commit + ':' + ref)
    console.log('Published gh-pages at ' + commit.slice(0, 8))
  } else console.log('No changes to publish.')
} finally {
  try {
    git('worktree', 'remove', '--force', checkout)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
