import { readFileSync, writeFileSync, readdirSync, mkdirSync, cpSync } from 'node:fs'

const EPOCHS = [
  'Primer', 'Creation', 'Ancient Kalimdor', 'Age of Kingdoms', 'Orcish Wars',
  'The Third War', 'Rebuilding', 'Outland & Northrend', 'Cataclysm & Pandaria',
  'Legion & War', 'Death & Rebirth'
]

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const inline = (s) => escape(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')

function parse (file, text) {
  const lines = text.split('\n')
  const title = lines.find((l) => l.startsWith('# ')).slice(2).trim()
  const meta = lines.find((l) => l.startsWith('> ')).slice(2)
  const era = meta.match(/Era: ([^·]+)/)[1].trim()
  const place = meta.match(/Where: ([^·]+)/)[1].trim()
  const who = (meta.match(/Who: ([^·]+)/) || [])[1]?.trim() || null
  const epoch = EPOCHS.indexOf(era)
  if (epoch < 0) throw new Error(`${file}: unknown era "${era}"`)

  const sections = { story: [] }
  let current = 'story'
  let para = []
  const flush = () => {
    if (para.length) sections[current].push(para.join(' '))
    para = []
  }
  for (const line of lines) {
    if (line.startsWith('# ') || line.startsWith('> ')) continue
    if (line.startsWith('## ')) {
      flush()
      current = line.slice(3).trim().toLowerCase()
      sections[current] = []
    } else if (line.trim() === '') {
      flush()
    } else if (line.startsWith('- ')) {
      flush()
      sections[current].push(line)
    } else {
      para.push(line.trim())
    }
  }
  flush()

  const toBlocks = (items) => {
    const out = []
    let list = null
    for (const item of items) {
      if (item.startsWith('- ')) {
        list ??= []
        list.push(`<li>${inline(item.slice(2))}</li>`)
      } else {
        if (list) out.push(`<ul>${list.join('')}</ul>`), (list = null)
        out.push(`<p>${inline(item)}</p>`)
      }
    }
    if (list) out.push(`<ul>${list.join('')}</ul>`)
    return out.join('')
  }

  const terms = (sections['key names'] || []).map((l) => {
    const m = l.match(/^- \*\*(.+?)\*\*: (.+)$/)
    if (!m) throw new Error(`${file}: bad key name line "${l}"`)
    return [m[1], m[2]]
  })

  const deeper = (sections['go deeper'] || []).map((l) => {
    const m = l.match(/^- \*\*(Play|Read|Watch)\*\*: (.+)$/)
    if (!m) throw new Error(`${file}: bad go deeper line "${l}"`)
    return [m[1], inline(m[2])]
  })

  const words = sections.story.join(' ').split(/\s+/).length +
    (sections['why it matters'] || []).join(' ').split(/\s+/).length

  return {
    slug: file.replace(/^\d+-/, '').replace(/\.md$/, ''),
    title,
    era,
    epoch,
    place,
    who: who && inline(who),
    story: toBlocks(sections.story),
    why: toBlocks(sections['why it matters'] || []),
    remember: inline((sections.remember || []).join(' ')),
    terms: terms.map(([n, d]) => [inline(n), inline(d)]),
    deeper,
    minutes: Math.max(1, Math.round(words / 200))
  }
}

const files = readdirSync('lore').filter((f) => f.endsWith('.md')).sort()
const doses = files.map((f) => parse(f, readFileSync(`lore/${f}`, 'utf8')))

const taleFiles = readdirSync('tales').filter((f) => f.endsWith('.md')).sort()
const tales = taleFiles.map((f) => parse(f, readFileSync(`tales/${f}`, 'utf8')))
// Tales unlock in file order, so new tales are appended with the next number; never renumber existing ones.

const template = readFileSync('src/index.html', 'utf8')
const data = JSON.stringify({ epochs: EPOCHS, doses, tales }).replace(/</g, '\\u003c')
mkdirSync('dist', { recursive: true })
cpSync('src/static', 'dist', { recursive: true })
writeFileSync('dist/index.html', template.replace('/*__DATA__*/null', data).replace('__BUILT_AT__', new Date().toISOString()))
console.log(`Built ${doses.length} doses and ${tales.length} tales → dist/index.html`)
