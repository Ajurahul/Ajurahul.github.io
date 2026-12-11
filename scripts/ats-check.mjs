// ATS / crawler readiness check for the built site (run `npm run build` first).
//   npm run ats-check                      structure, metadata, contact and keyword checks
//   npm run ats-check -- --jd job.txt      also scores keyword overlap against a job description
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'dist')
const read = (f) => readFileSync(join(dist, f), 'utf8')
const results = []
const check = (level, ok, msg) => results.push({ level, ok, msg })
const textOf = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()

const pages = ['index.html', ...['logiq', 'spydersense', 'codespyder', 'selfcare-split', 'prospect'].map((id) => `projects/${id}/index.html`)]

for (const page of pages) {
  const html = read(page)
  const tag = (re) => re.exec(html)?.[1]
  const title = tag(/<title>([\s\S]*?)<\/title>/) ?? ''
  const desc = tag(/<meta name="description" content="([^"]*)"/) ?? ''
  const headings = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1])
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0])

  check('error', title.length >= 25 && title.length <= 70, `${page}: title length ${title.length} (want 25-70)`)
  check('warn', desc.length >= 70 && desc.length <= 165, `${page}: description length ${desc.length} (want 70-165)`)
  check('error', /<link rel="canonical" href="https:\/\/[^"]+"/.test(html), `${page}: absolute canonical URL`)
  check('warn', /property="og:image"/.test(html) && /name="twitter:image"/.test(html), `${page}: Open Graph and Twitter image tags`)
  check('error', headings.filter((h) => h === 1).length === 1, `${page}: exactly one <h1> (found ${headings.filter((h) => h === 1).length})`)
  check('error', headings.every((h, i) => i === 0 || h <= headings[i - 1] + 1), `${page}: heading levels never skip`)
  check('error', imgs.every((i) => /\balt="/.test(i)), `${page}: every <img> has alt text`)
  check('error', textOf(html.split('<div id="root">')[1] ?? '').split(' ').length > 120, `${page}: content is present without JavaScript`)
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json) } catch { check('error', false, `${page}: invalid JSON-LD`) }
  }
  // Internal links must resolve to a built file.
  const hrefs = new Set([...html.matchAll(/<a [^>]*href="(\/[^"#]*)[^"]*"/g)].map((m) => m[1]))
  const broken = [...hrefs].filter((href) => !existsSync(join(dist, href.endsWith('/') ? `${href.slice(1)}index.html` : href.slice(1))))
  check('error', broken.length === 0, `${page}: ${hrefs.size} internal links resolve${broken.length ? ` (broken: ${broken.join(', ')})` : ''}`)
}

const home = read('index.html')
const homeText = textOf(home.split('<div id="root">')[1])
check('error', /application\/ld\+json/.test(home) && /"@type":"Person"/.test(home), 'home: Person structured data')
for (const h of ['Experience', 'Projects', 'Skills', 'Education', 'Achievements', 'Contact'])
  check('error', new RegExp(`<h[23][^>]*>${h}<`).test(home), `home: standard "${h}" heading`)
check('error', /ajurahul02@gmail\.com/.test(homeText), 'home: email visible as plain text')
check('error', /\+91 ?7904015843/.test(homeText), 'home: phone visible as plain text')
check('error', /linkedin\.com\/in\//.test(home) && /github\.com\/Ajurahul/.test(home), 'home: LinkedIn and GitHub links')
check('error', existsSync(join(dist, 'resume/Aju_K_Java_Full_Stack_Resume.pdf')), 'resume PDF is published')
check('error', existsSync(join(dist, 'resume/Aju_K_CV.docx')), 'CV DOCX is published')
check('error', existsSync(join(dist, 'cv/index.html')), 'viewable CV page is published')
check('error', existsSync(join(dist, 'sitemap.xml')) && existsSync(join(dist, 'robots.txt')), 'sitemap.xml and robots.txt are published')

const keywords = ['Java 21', 'Spring Boot', 'Microservices', 'REST APIs', 'AWS', 'Terraform', 'Docker', 'CI/CD', 'Jenkins',
  'Python', 'JUnit 5', 'Mockito', 'Google ADK', 'OpenSearch', 'Domain-Driven Design', 'Datadog']
const missing = keywords.filter((k) => !homeText.toLowerCase().includes(k.toLowerCase()))
check('warn', missing.length === 0, `core keywords present${missing.length ? ` (missing: ${missing.join(', ')})` : ''}`)

let failed = 0
for (const { level, ok, msg } of results) {
  if (!ok && level === 'error') failed++
  console.log(`${ok ? 'PASS' : level === 'error' ? 'FAIL' : 'WARN'}  ${msg}`)
}
const passed = results.filter((r) => r.ok).length
console.log(`\n${passed}/${results.length} checks passed, ${failed} errors`)

// Optional: keyword alignment with a job description.
const jdFlag = process.argv.indexOf('--jd')
if (jdFlag > -1) {
  const stop = new Set('the and for with you your our are will have has from that this their they who all can able work working experience years year team role strong skills ability knowledge including such using use build building develop developing across within into more than other related plus must should'.split(' '))
  const words = readFileSync(process.argv[jdFlag + 1], 'utf8').toLowerCase().match(/[a-z][a-z0-9+#./-]{2,}/g) ?? []
  const freq = new Map()
  for (const w of words) if (!stop.has(w)) freq.set(w, (freq.get(w) ?? 0) + 1)
  const top = [...freq].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([w]) => w)
  const lower = homeText.toLowerCase()
  const hit = top.filter((w) => lower.includes(w))
  console.log(`\nJob description keyword match: ${hit.length}/${top.length} (${Math.round((hit.length / top.length) * 100)}%)`)
  console.log(`Missing: ${top.filter((w) => !hit.includes(w)).join(', ') || 'none'}`)
  console.log('Only add a missing keyword to the site if it is true for you.')
}
process.exit(failed ? 1 : 0)
