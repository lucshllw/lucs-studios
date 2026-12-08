// Grava a rolagem de um site para o card do Works (CDP screencast, 1920x1200) — 08/12/2026.
// Precisa de playwright resolvível (rodar copiado numa pasta que o tenha). Uso:
//   node rec-project.mjs <saida> <slug> <url> [scrollPx=8000] [ms=15000] [preMs=5000]
// Saída: <saida>/<slug>/fNNNNN.jpg + list.txt (concat do ffmpeg com as durações reais) + info.json
import { chromium } from 'playwright'
import fs from 'node:fs'; import path from 'node:path'
const [out, slug, url, px = '8000', ms = '15000', pre = '5000'] = process.argv.slice(2)
const dir = path.join(out, slug); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true })
const b = await chromium.launch({ headless: false, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--window-size=1940,1300', '--lang=en-US'] })
const ctx = await b.newContext({ viewport: { width: 1920, height: 1200 }, locale: 'en-US' })
const p = await ctx.newPage()
await p.goto(url, { waitUntil: 'load', timeout: 90000 }).catch((e) => console.log('goto', e.message))
const info = await p.evaluate(() => ({ title: document.title, desc: document.querySelector('meta[name=description]')?.content, h: document.documentElement.scrollHeight, text: document.body.innerText.slice(0, 1800), scripts: [...document.scripts].map((s) => s.src).filter(Boolean).slice(0, 12), canvas: document.querySelectorAll('canvas').length }))
fs.writeFileSync(path.join(dir, 'info.json'), JSON.stringify(info, null, 1))
await p.waitForTimeout(+pre)
const cdp = await ctx.newCDPSession(p)
const frames = []
cdp.on('Page.screencastFrame', async (f) => { frames.push(f.metadata.timestamp); fs.writeFileSync(path.join(dir, `f${String(frames.length - 1).padStart(5, '0')}.jpg`), Buffer.from(f.data, 'base64')); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}) })
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1200, everyNthFrame: 1 })
const t0 = Date.now(); await p.waitForTimeout(1500)
const n = Math.round(+ms / 50); for (let i = 0; i < n; i++) { await p.mouse.wheel(0, +px / n); await p.waitForTimeout(50) }
await p.waitForTimeout(1500)
await cdp.send('Page.stopScreencast'); await p.waitForTimeout(300)
const L = frames.map((t, i) => `file 'f${String(i).padStart(5, '0')}.jpg'\nduration ${Math.max(0.001, (frames[i + 1] ?? t + 1 / 30) - t).toFixed(4)}`)
L.push(`file 'f${String(frames.length - 1).padStart(5, '0')}.jpg'`)
fs.writeFileSync(path.join(dir, 'list.txt'), L.join('\n'))
console.log(slug, frames.length, 'frames', ((Date.now() - t0) / 1000).toFixed(1) + 's')
console.log(JSON.stringify(info, null, 1))
await b.close()
