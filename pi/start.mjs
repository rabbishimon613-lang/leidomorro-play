// The one part on the Pi that never changes by itself, so it is kept small. It belongs to root and runs without rights.
//   start.mjs update   fetches a new release, checks every hash, lays it ready; started every ten minutes
//   start.mjs match    runs the match; tries a new release, and goes back to the old one if it does not hold
//   start.mjs door     runs the way in from outside
// Its folder: releases/<name>/, tools/, and one-line files: current, previous, next, bad.
// book/ is the match's own: the only place where the program that runs it may write.
import { spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const HOME = process.env.STATE_DIRECTORY ?? '/var/lib/leidomorro'
const SITE = process.env.MATCH_FILES ?? 'https://leidomorro.morro1.workers.dev/pi/'
const PORT = process.env.MATCH_PORT ?? '8787'
const TRIAL = Number(process.env.MATCH_TRIAL ?? 60) * 1000 // a new release must hold this long
const MB = 2 ** 20
const NAME = /^[0-9a-f]{16}$/
const HASH = /^[0-9a-f]{64}$/

const read = (f) => { try { return readFileSync(`${HOME}/${f}`, 'utf8').trim() } catch { return '' } }
const write = (f, text) => { writeFileSync(`${HOME}/${f}.new`, `${text}\n`); renameSync(`${HOME}/${f}.new`, `${HOME}/${f}`) }
const release = (f) => { const v = read(f); return NAME.test(v) && existsSync(`${HOME}/releases/${v}/server.mjs`) ? v : '' }
const bad = () => read('bad').split('\n').filter((v) => NAME.test(v))
const say = (text) => console.log(text)

// ---- update

async function get(url, most, tries = 3) {
  try { return await once(url, most) } catch (e) {
    if (tries < 2) throw new Error(`${url}: ${e.message}`)
    await sleep(3000)
    return get(url, most, tries - 1)
  }
}
async function once(url, most) {
  // A line of its own each time: a kept one goes stale while a slow card unpacks the file before.
  const res = await fetch(url, { signal: AbortSignal.timeout(600_000), cache: 'no-store', headers: { connection: 'close' } })
  if (!res.ok) throw new Error(res.status)
  const parts = []
  let size = 0
  for await (const part of res.body) {
    size += part.length
    if (size > most) throw new Error('too big')
    parts.push(part)
  }
  return Buffer.concat(parts)
}

async function checked(url, sha256, most) {
  if (!HASH.test(sha256)) throw new Error('no hash')
  const bytes = await get(url, most)
  if (createHash('sha256').update(bytes).digest('hex') !== sha256) throw new Error(`${url}: not what was promised`)
  return bytes
}

/** node and cloudflared, each from its maker. What is running stays until the new one is whole. */
async function tool(name, { url, sha256 }) {
  const from = { node: 'https://nodejs.org/dist/', cloudflared: 'https://pkg.cloudflare.com/cloudflared/' }[name]
  if (!from || (!url.startsWith(from) && !url.startsWith(SITE))) throw new Error(`${name}: from elsewhere`)
  const file = `${name}-${sha256.slice(0, 16)}`
  if (read(`tools/${name}`) === file && existsSync(`${HOME}/tools/${file}`)) return
  const tmp = `${HOME}/tools/tmp`
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp, { recursive: true })
  writeFileSync(`${tmp}/pack`, await checked(url, sha256, 120 * MB))
  const run = (cmd, ...args) => { if (spawnSync(cmd, args, { stdio: 'ignore' }).status !== 0) throw new Error(`${name}: ${cmd}`) }
  if (name === 'node') run('tar', '-xzf', `${tmp}/pack`, '-C', tmp, '--strip-components=1')
  else run('dpkg-deb', '-x', `${tmp}/pack`, tmp)
  const program = name === 'node' ? `${tmp}/bin/node` : `${tmp}/usr/bin/cloudflared`
  chmodSync(program, 0o755)
  run(program, '--version')
  renameSync(program, `${HOME}/tools/${file}`)
  write(`tools/${name}`, file)
  rmSync(tmp, { recursive: true, force: true })
  for (const f of readdirSync(`${HOME}/tools`)) if (f.startsWith(`${name}-`) && f !== file) rmSync(`${HOME}/tools/${f}`)
  say(`${name} is new`)
}

async function update() {
  for (const d of ['releases', 'tools']) mkdirSync(`${HOME}/${d}`, { recursive: true })
  const wanted = JSON.parse(await get(`${SITE}release.json`, 0.1 * MB))
  const name = wanted.release
  if (!NAME.test(name)) throw new Error('no release')
  for (const t of ['node', 'cloudflared']) {
    try { await tool(t, wanted.tools[t][process.arch]) } catch (e) { if (!read(`tools/${t}`)) throw e; say(e.message) }
  }
  if (name === release('current')) return rmSync(`${HOME}/next`, { force: true })
  if (name === release('next') || bad().includes(name)) return
  if (!Array.isArray(wanted.files) || wanted.files.length > 20) throw new Error('files')
  const tmp = `${HOME}/releases/tmp`
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp)
  for (const f of wanted.files) {
    if (!/^[a-z][a-z0-9-]*\.(mjs|bin|json)$/.test(f.name)) throw new Error('name')
    writeFileSync(`${tmp}/${f.name}`, await checked(`${SITE}${name}/${f.name}`, f.sha256, 40 * MB))
  }
  rmSync(`${HOME}/releases/${name}`, { recursive: true, force: true })
  renameSync(tmp, `${HOME}/releases/${name}`)
  write('next', name)
  const kept = ['current', 'previous', 'next'].map(read)
  for (const d of readdirSync(`${HOME}/releases`)) if (!kept.includes(d)) rmSync(`${HOME}/releases/${d}`, { recursive: true, force: true })
  say(`release ${name} is ready`)
}

// ---- run

let child = null
let ending = false
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { ending = true; child ? child.kill() : process.exit(0) })

/** It may read its own release, and write nowhere but what `extra` says (Node's own permission model, under systemd's). */
function begin(name, file, extra = []) {
  const dir = `${HOME}/releases/${name}`
  const node = read('tools/node')
  child = spawn(node ? `${HOME}/tools/${node}` : process.execPath, ['--no-warnings', '--max-old-space-size=160', '--permission', `--allow-fs-read=${dir}/`, ...extra, `${dir}/${file}`],
    { stdio: 'inherit', cwd: dir, env: { ...process.env, WS_NO_BUFFER_UTIL: '1', MATCH_BOOK: `${HOME}/book/book.json` } })
  child.gone = new Promise((done) => { child.on('exit', done); child.on('error', done) })
  child.out = false
  child.gone.then(() => { child.out = true })
  return child
}
async function stop() {
  child.kill()
  await Promise.race([child.gone, sleep(5000)])
  child.kill('SIGKILL')
  await child.gone
}

async function well() {
  try { return await (await fetch(`http://127.0.0.1:${PORT}/health`, { signal: AbortSignal.timeout(2000) })).json() } catch { return null }
}

/** Runs one release until it falls, stops answering or a newer one is due. Says which, and whether it had held. */
async function hold(name) {
  mkdirSync(`${HOME}/book`, { recursive: true })
  begin(name, 'server.mjs', [`--allow-fs-read=${HOME}/book/`, `--allow-fs-write=${HOME}/book/`])
  const started = Date.now()
  let [step, sick, held, due] = [-1, 0, false, 0]
  while (!child.out) {
    await Promise.race([child.gone, sleep(Math.min(2000, TRIAL / 4))])
    if (child.out) break
    const h = await well()
    if (h?.release === name && h.step > step) [step, sick] = [h.step, 0]
    else if (++sick > 10) { say(`release ${name} does not answer`); await stop(); break }
    if (!held && !sick && Date.now() - started > TRIAL) {
      held = true
      if (release('current') !== name) {
        if (release('current')) write('previous', release('current'))
        write('current', name)
        say(`release ${name} holds`)
      }
      if (read('next') === name) rmSync(`${HOME}/next`, { force: true })
    }
    const next = held && release('next')
    if (next && next !== name && !bad().includes(next)) {
      due ||= Date.now()
      // When nobody is there or a match has just ended; after a quarter of an hour in any case.
      if (h?.people === 0 || h?.phase === 'result' || Date.now() - due > 900_000) { await stop(); return { held, due: true } }
    }
  }
  return { held, due: false }
}

async function match() {
  let falls = []
  while (!ending) {
    const current = release('current')
    const next = release('next')
    const name = next && !bad().includes(next) ? next : current
    if (!name) { await sleep(5000); continue }
    const { held, due } = await hold(name)
    if (ending) break
    if (due) { falls = []; continue }
    say(`release ${name} fell`)
    falls = [...falls.filter((t) => Date.now() - t < 600_000), Date.now()]
    const back = name === current ? release('previous') : current
    const hopeless = name === current ? falls.length >= 5 : !held
    if (hopeless && back && back !== name) {
      write('bad', [...bad(), name].slice(-20).join('\n'))
      write('current', back)
      rmSync(`${HOME}/next`, { force: true })
      say(`back to release ${back}`)
      falls = []
    } else await sleep(Math.min(30_000, 500 * 2 ** falls.length))
  }
}

async function door() {
  while (!ending) {
    const name = release('current')
    const key = `${name} ${read('tools/cloudflared')}`
    if (!name) { await sleep(3000); continue }
    process.env.CLOUDFLARED = `${HOME}/tools/${read('tools/cloudflared')}`
    begin(name, 'door.mjs', ['--allow-child-process', '--allow-fs-read=/etc/leidomorro/'])
    while (!child.out) {
      await Promise.race([child.gone, sleep(30_000)])
      // A new door is tried when it differs; the address changes with it, so not for nothing.
      const now = release('current')
      if (child.out || !now || `${now} ${read('tools/cloudflared')}` === key) continue
      const same = readFileSync(`${HOME}/releases/${now}/door.mjs`).equals(readFileSync(`${HOME}/releases/${name}/door.mjs`))
      if (!same || read('tools/cloudflared') !== key.split(' ')[1]) await stop()
    }
    if (!ending) await sleep(10_000)
  }
}

const work = { update, match, door }[process.argv[2]]
if (!work) throw new Error('update, match or door')
try { await work() } catch (e) { say(e.message); process.exit(1) }
process.exit(0)
