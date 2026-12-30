// The owner's Cloudflare, set up from the Pi with his own login and Cloudflare's own tool. Run once by install.sh, as the
// user without rights. It changes one Worker, which must be there already, and makes one small KV space.
// The login lies in memory only (HOME is in /run) and is given back at the end, whatever happens.
import { spawnSync } from 'node:child_process'
import { createHash, createHmac } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const SITE = process.env.SITE
const WORKER = 'leidomorro'
const SPACE = 'leidomorro-match'
const code = readFileSync('/etc/leidomorro/code', 'utf8').trim()
const say = (text = '') => console.log(text)

/** Is our code the one the site knows? Then all this is done already. */
async function known() {
  const body = JSON.stringify({ hello: true })
  try {
    const res = await fetch(`${SITE}/match/here`, { method: 'POST', body, headers: { 'x-sign': createHmac('sha256', code).update(body).digest('hex') }, signal: AbortSignal.timeout(10_000) })
    return res.ok && (await res.json()).ok === true
  } catch { return false }
}
const look = async (path) => {
  try {
    const res = await fetch(SITE + path, { signal: AbortSignal.timeout(20_000), cache: 'no-store' })
    return `${res.status} ${createHash('sha256').update(Buffer.from(await res.arrayBuffer())).digest('hex')}`
  } catch (e) { return e.message }
}

const wrangler = (args, { show = false, account } = {}) => {
  const env = { ...process.env, WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1', ...(account && { CLOUDFLARE_ACCOUNT_ID: account }) }
  const r = spawnSync(process.execPath, ['node_modules/wrangler/bin/wrangler.js', ...args], { env, encoding: 'utf8', stdio: ['ignore', show ? 'inherit' : 'pipe', show ? 'inherit' : 'pipe'], maxBuffer: 2 ** 25 })
  return { ok: r.status === 0, out: r.stdout ?? '', all: `${r.stdout ?? ''}${r.stderr ?? ''}` }
}
/** What a command says in JSON, after whatever it says before. */
const data = (r) => { const at = r.out.search(/^[[{]/m); return JSON.parse(r.out.slice(at)) }
/** The version that is up, of a list of deployments: the newest, whichever way they are listed. */
const up = (list) => [...list].sort((a, b) => String(b.created_on).localeCompare(String(a.created_on)))[0]?.versions?.[0]?.version_id
class Stop extends Error {}

let inside = false
async function setUp() {
  say()
  say('CLOUDFLARE: 1 of 4. Your permission.')
  say('  Open the address below on any phone or computer, type the code, and press Authorize.')
  say('  It asks for: seeing your account, and changing Workers and KV. This machine gives it back at the end.')
  say()
  for (let i = 0; i < 3 && !inside; i++) {
    if (i) say('\n  Not allowed in time. Here is a new code:\n')
    inside = wrangler(['login', '--device', '--browser=false', '--scopes', 'account:read', 'user:read', 'workers_scripts:write', 'workers_kv:write'], { show: true }).ok
  }
  if (!inside) throw new Stop('No permission was given. Nothing was changed in your Cloudflare.')

  say()
  say(`CLOUDFLARE: 2 of 4. Looking for the Worker "${WORKER}". Nothing is changed yet.`)
  const who = wrangler(['whoami', '--json'])
  if (!who.ok) throw new Stop('Cloudflare did not say which account this is. Nothing was changed.')
  const found = []
  for (const { id } of data(who).accounts ?? []) {
    const r = wrangler(['deployments', 'list', '--name', WORKER, '--json'], { account: id })
    if (r.ok) found.push({ id, list: data(r) })
  }
  if (found.length !== 1) throw new Stop(`${found.length ? 'More than one' : 'No'} Worker "${WORKER}" in this Cloudflare login. Nothing was changed.`)
  const account = found[0].id
  const before = up(found[0].list)
  if (!before) throw new Stop('The Worker has no version to go back to. Nothing was changed.')
  const pages = ['/', '/robots.txt', '/pi/release.json']
  const was = await Promise.all(pages.map(look))

  say(`CLOUDFLARE: 3 of 4. A small KV space, "${SPACE}": there the site notes the address of this machine's tunnel.`)
  const spaces = wrangler(['kv', 'namespace', 'list'], { account })
  if (!spaces.ok) throw new Stop('The KV spaces cannot be read. Nothing was changed.')
  const mine = () => data(wrangler(['kv', 'namespace', 'list'], { account })).find((n) => n.title === SPACE)?.id
  let space = data(spaces).find((n) => n.title === SPACE)?.id
  if (space) say('  It is there already.')
  else {
    if (!wrangler(['kv', 'namespace', 'create', SPACE], { account }).ok) throw new Stop('The KV space could not be made. The Worker was not touched.')
    space = mine()
    if (!/^[0-9a-f]{32}$/.test(space ?? '')) throw new Stop('The new KV space is not listed. The Worker was not touched.')
  }

  say(`CLOUDFLARE: 4 of 4. The Worker "${WORKER}": its new code from the game's repository, the KV space, and this machine's secret code.`)
  // In a folder of its own: wrangler sends along whatever lies beside it.
  mkdirSync('worker')
  copyFileSync('worker.js', 'worker/worker.js')
  const { kv_namespaces, main, ...rest } = JSON.parse(readFileSync('worker.json', 'utf8'))
  writeFileSync('worker/wrangler.json', JSON.stringify({ ...rest, name: WORKER, main: 'worker.js', kv_namespaces: [{ binding: 'MATCH', id: space }] }))
  writeFileSync(`${process.env.HOME}/secret.json`, JSON.stringify({ MATCH_CODE: code }), { mode: 0o600 })
  const put = wrangler(['deploy', '--config', 'worker/wrangler.json', '--no-bundle', '--keep-vars', '--secrets-file', `${process.env.HOME}/secret.json`, '--message', 'People in the same match'], { account })
  // The new one takes some seconds to be everywhere. A page that answers otherwise three times running is hurt, and that ends it at once.
  let good = false
  for (let i = 0, hurt = 0; put.ok && i < 20 && !good && hurt < 3; i++) {
    await sleep(3000)
    const same = (await Promise.all(pages.map(look))).every((v, k) => v === was[k])
    hurt = same ? 0 : hurt + 1
    good = same && (await known()) && (await look('/match.json')).startsWith('200')
  }
  if (!good) {
    if (!put.ok) say(put.all.replace(/\x1b\[[\d;]*m/g, '').split('\n').filter((l) => /ERROR|error/.test(l)).slice(0, 3).join('\n'))
    // What counts is which version is up now, not what the tool said: it may have failed after the change.
    const list = () => { const r = wrangler(['deployments', 'list', '--name', WORKER, '--json'], { account }); return r.ok ? up(data(r)) : '' }
    if (list() === before) throw new Stop('The new Worker was not taken. The old one goes on, the game was not touched.')
    say('  It did not go as it should. Putting the old Worker back ...')
    wrangler(['rollback', before, '--name', WORKER, '--yes', '--message', 'Back by itself'], { account })
    if (list() === before) throw new Stop('The old Worker is back. The game goes on as before.')
    throw new Stop(`The old Worker could NOT be put back. In Cloudflare: Workers, ${WORKER}, Deployments, version ${before.slice(0, 8)}, Rollback.`)
  }
  say('  Done: the site knows this machine, and the game answers as before.')
}

let failed = ''
if (await known()) say('Cloudflare is set up already.')
else {
  try { await setUp() } catch (e) { failed = e instanceof Stop ? e.message : `It went wrong: ${e.message}` }
  if (inside) say(wrangler(['logout']).ok ? 'The permission was given back to Cloudflare.' : 'This machine forgets the permission, but Cloudflare did not hear it: take it from "Wrangler" in your profile there.')
}
if (failed) { say(); say(failed); process.exit(1) }
