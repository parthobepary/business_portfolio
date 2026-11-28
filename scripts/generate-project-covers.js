/**
 * Generates a stylised UI cover illustration per project.
 *
 * These are *designed covers*, not screenshots — schematic layouts that show
 * what each product does, drawn in the portfolio's own palette. Drop a real
 * screenshot into public/images/projects/ and point the data file at it to
 * replace one.
 */
const sharp = require('sharp')
const path = require('path')

const OUT = 'E:/development/business_portfolio/public/images/projects'
const W = 1200
const H = 675

const INK = '#0a0d18'
const PANEL = '#111627'
const PANEL_2 = '#171d31'
const LINE = '#ffffff14'
const TEXT = '#e8ecf6'
const MUTED = '#8c97b4'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const F = 'Segoe UI, Arial, sans-serif'

/** Window chrome shared by every cover. */
const frame = (title, accent) => `
  <rect x="60" y="92" width="1080" height="520" rx="18" fill="${PANEL}" stroke="${LINE}"/>
  <rect x="60" y="92" width="1080" height="46" rx="18" fill="${PANEL_2}"/>
  <rect x="60" y="124" width="1080" height="14" fill="${PANEL_2}"/>
  <circle cx="90" cy="115" r="6" fill="#ff5f57"/>
  <circle cx="110" cy="115" r="6" fill="#febc2e"/>
  <circle cx="130" cy="115" r="6" fill="#28c840"/>
  <rect x="156" y="105" width="210" height="20" rx="10" fill="${INK}" opacity="0.6"/>
  <text x="172" y="120" font-family="${F}" font-size="12" fill="${MUTED}">${esc(title)}</text>
  <circle cx="1104" cy="115" r="11" fill="${accent}" opacity="0.9"/>`

const bar = (x, y, w, h, fill, r = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`

const label = (x, y, text, size = 14, fill = MUTED, weight = 400) =>
  `<text x="${x}" y="${y}" font-family="${F}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(text)}</text>`

/** Header above the window: project name + category. */
const heading = (name, kind, accent) => `
  <text x="60" y="56" font-family="${F}" font-size="27" font-weight="700" fill="${TEXT}">${esc(name)}</text>
  <text x="${60 + name.length * 15 + 22}" y="56" font-family="${F}" font-size="16" fill="${accent}">${esc(kind)}</text>`

/* ------------------------------------------------------------------ */
/* per-project content                                                 */
/* ------------------------------------------------------------------ */

// sidebar used by the dashboard-style covers
const sidebar = (accent, items) => `
  <rect x="60" y="138" width="190" height="474" fill="${PANEL_2}"/>
  <rect x="84" y="166" width="26" height="26" rx="8" fill="${accent}"/>
  ${bar(120, 174, 72, 10, '#ffffff22', 5)}
  ${items
    .map((t, i) => {
      const y = 224 + i * 40
      const on = i === 0
      return `${on ? bar(76, y - 16, 158, 32, accent + '26', 8) : ''}
        ${bar(92, y - 5, 12, 12, on ? accent : '#ffffff2e', 3)}
        ${label(116, y + 5, t, 13, on ? TEXT : MUTED, on ? 600 : 400)}`
    })
    .join('')}`

const statCard = (x, y, w, title, value, accent, delta) => `
  <rect x="${x}" y="${y}" width="${w}" height="92" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
  ${label(x + 18, y + 30, title, 12, MUTED, 600)}
  <text x="${x + 18}" y="${y + 62}" font-family="${F}" font-size="26" font-weight="700" fill="${TEXT}">${esc(value)}</text>
  ${delta ? label(x + 18, y + 80, delta, 11, accent, 600) : ''}`

const covers = {
  /* ---------------- Coaching Manager — admin dashboard ------------- */
  'coaching-manager': (accent) => `
    ${sidebar(accent, ['Dashboard', 'Students', 'Batches', 'Attendance', 'Fees', 'Reports'])}
    ${label(282, 186, 'Institute overview', 18, TEXT, 700)}
    ${label(282, 208, 'This month', 12, MUTED)}
    ${statCard(282, 226, 192, 'Students', '1,248', accent, '+12% vs last month')}
    ${statCard(490, 226, 192, 'Fees collected', '৳12,84,500', accent, '+8.7%')}
    ${statCard(698, 226, 192, 'Pending', '৳2,45,300', '#fbbf24', '32 students')}
    ${statCard(906, 226, 192, 'Batches', '42', accent, '5 starting')}

    <rect x="282" y="340" width="400" height="248" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
    ${label(302, 370, 'Fee collection', 13, TEXT, 600)}
    ${[70, 112, 86, 148, 124, 170, 142]
      .map((h, i) => bar(312 + i * 52, 560 - h, 30, h, i === 5 ? accent : accent + '66'))
      .join('')}
    <line x1="302" y1="566" x2="662" y2="566" stroke="${LINE}"/>

    <rect x="698" y="340" width="400" height="248" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
    ${label(718, 370, 'Recent collections', 13, TEXT, 600)}
    ${[0, 1, 2, 3]
      .map((i) => {
        const y = 398 + i * 46
        return `<circle cx="732" cy="${y + 14}" r="13" fill="${accent}33"/>
          ${bar(756, y + 6, 120, 9, '#ffffff33', 4)}
          ${bar(756, y + 22, 72, 7, '#ffffff1f', 4)}
          ${bar(1010, y + 10, 64, 11, accent + '55', 5)}`
      })
      .join('')}`,

  /* ---------------- MCQ Boss — exam app on phone ------------------- */
  'mcq-boss': (accent) => `
    <rect x="60" y="138" width="1080" height="474" fill="${INK}"/>
    <!-- phone -->
    <rect x="120" y="172" width="286" height="408" rx="34" fill="${PANEL_2}" stroke="${LINE}"/>
    <rect x="138" y="196" width="250" height="360" rx="22" fill="${INK}"/>
    ${label(160, 232, 'Question 7 of 20', 12, MUTED)}
    ${bar(160, 244, 206, 6, '#ffffff14', 3)}
    ${bar(160, 244, 72, 6, accent, 3)}
    ${label(160, 282, 'Which protocol powers', 14, TEXT, 600)}
    ${label(160, 302, 'real-time updates?', 14, TEXT, 600)}
    ${['HTTP polling', 'WebSockets', 'FTP', 'SMTP']
      .map((t, i) => {
        const y = 326 + i * 44
        const on = i === 1
        return `<rect x="160" y="${y}" width="206" height="34" rx="9" fill="${on ? accent + '2e' : '#ffffff0a'}" stroke="${on ? accent : LINE}"/>
          <circle cx="178" cy="${y + 17}" r="6" fill="none" stroke="${on ? accent : '#ffffff33'}" stroke-width="2"/>
          ${on ? `<circle cx="178" cy="${y + 17}" r="3" fill="${accent}"/>` : ''}
          ${label(194, y + 22, t, 12, on ? TEXT : MUTED)}`
      })
      .join('')}
    <rect x="160" y="508" width="206" height="32" rx="9" fill="${accent}"/>
    <text x="263" y="529" font-family="${F}" font-size="13" font-weight="700" fill="#0a0d18" text-anchor="middle">Next</text>

    <!-- analytics panel -->
    <rect x="452" y="196" width="646" height="180" rx="14" fill="${PANEL_2}" stroke="${LINE}"/>
    ${label(476, 228, 'Performance analytics', 14, TEXT, 700)}
    ${[
      ['Accuracy', '85%'],
      ['Tests taken', '43'],
      ['Avg. time', '02:30'],
      ['Rank', '#12'],
    ]
      .map(([t, v], i) => {
        const x = 476 + i * 156
        return `${label(x, 266, t, 11, MUTED, 600)}
          <text x="${x}" y="296" font-family="${F}" font-size="24" font-weight="700" fill="${TEXT}">${esc(v)}</text>
          ${bar(x, 312, 118, 7, '#ffffff14', 4)}
          ${bar(x, 312, [100, 74, 88, 56][i], 7, accent, 4)}`
      })
      .join('')}

    <!-- question bank -->
    <rect x="452" y="396" width="646" height="184" rx="14" fill="${PANEL_2}" stroke="${LINE}"/>
    ${label(476, 428, 'Question bank', 14, TEXT, 700)}
    ${[0, 1, 2]
      .map((i) => {
        const y = 450 + i * 40
        return `<rect x="476" y="${y}" width="598" height="32" rx="8" fill="#ffffff08"/>
          ${bar(492, y + 12, 10, 10, accent + '88', 3)}
          ${bar(516, y + 12, [300, 240, 270][i], 9, '#ffffff2b', 4)}
          ${bar(1000, y + 11, 58, 11, '#ffffff1f', 5)}`
      })
      .join('')}`,

  /* ---------------- BD Funnel Builder — page builder --------------- */
  'bd-funnel-builder': (accent) => `
    <!-- left tool rail -->
    <rect x="60" y="138" width="72" height="474" fill="${PANEL_2}"/>
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => bar(80, 170 + i * 46, 32, 32, i === 1 ? accent : '#ffffff17', 9))
      .join('')}

    <!-- element panel -->
    <rect x="132" y="138" width="180" height="474" fill="#0e1322"/>
    ${label(152, 170, 'Elements', 12, MUTED, 700)}
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => {
        const x = 152 + (i % 2) * 78
        const y = 186 + Math.floor(i / 2) * 64
        return `<rect x="${x}" y="${y}" width="66" height="52" rx="9" fill="#ffffff0a" stroke="${LINE}"/>
          ${bar(x + 20, y + 18, 26, 4, '#ffffff33', 2)}
          ${bar(x + 20, y + 28, 18, 4, '#ffffff1f', 2)}`
      })
      .join('')}
    ${label(152, 410, 'Sections', 12, MUTED, 700)}
    ${[0, 1, 2]
      .map(
        (i) => `<rect x="152" y="${424 + i * 44}" width="144" height="34" rx="8" fill="#ffffff08" stroke="${LINE}"/>
        ${bar(166, 436 + i * 44, 86, 8, '#ffffff2b', 4)}`,
      )
      .join('')}

    <!-- canvas -->
    <rect x="312" y="138" width="612" height="474" fill="#0b0f1c"/>
    <rect x="344" y="168" width="548" height="416" rx="12" fill="${PANEL_2}" stroke="${accent}" stroke-dasharray="6 5"/>
    <rect x="344" y="168" width="548" height="52" rx="12" fill="#ffffff0a"/>
    ${bar(366, 186, 70, 14, accent + '99', 5)}
    ${[0, 1, 2, 3].map((i) => bar(560 + i * 62, 188, 44, 10, '#ffffff26', 5)).join('')}
    <rect x="344" y="236" width="548" height="180" fill="#ffffff05"/>
    ${label(380, 300, 'Build your store', 30, TEXT, 700)}
    ${bar(380, 320, 300, 10, '#ffffff22', 5)}
    ${bar(380, 340, 220, 10, '#ffffff16', 5)}
    <rect x="380" y="362" width="122" height="34" rx="9" fill="${accent}"/>
    ${[0, 1, 2]
      .map((i) => `<rect x="${372 + i * 176}" y="436" width="152" height="126" rx="10" fill="#ffffff08" stroke="${LINE}"/>
        <rect x="${372 + i * 176}" y="436" width="152" height="62" rx="10" fill="${accent}1f"/>
        ${bar(390 + i * 176, 512, 94, 9, '#ffffff2b', 4)}
        ${bar(390 + i * 176, 530, 64, 8, '#ffffff17', 4)}`)
      .join('')}

    <!-- right inspector -->
    <rect x="924" y="138" width="216" height="474" fill="#0e1322"/>
    ${label(948, 170, 'Properties', 12, MUTED, 700)}
    ${[0, 1, 2, 3, 4]
      .map((i) => {
        const y = 192 + i * 56
        return `${label(948, y + 12, ['Layout', 'Spacing', 'Typography', 'Colour', 'Visibility'][i], 11, MUTED)}
          <rect x="948" y="${y + 20}" width="168" height="26" rx="7" fill="#ffffff0a" stroke="${LINE}"/>
          ${bar(960, y + 29, [70, 54, 86, 40, 62][i], 8, i === 3 ? accent + 'aa' : '#ffffff26', 4)}`
      })
      .join('')}
    <rect x="948" y="500" width="168" height="34" rx="9" fill="${accent}"/>
    <text x="1032" y="522" font-family="${F}" font-size="12" font-weight="700" fill="#0a0d18" text-anchor="middle">Publish</text>`,

  /* ---------------- Admission Assistant — guided search ------------ */
  'admission-assistant': (accent) => `
    <rect x="60" y="138" width="1080" height="474" fill="${INK}"/>
    <!-- search -->
    <rect x="96" y="176" width="700" height="46" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
    <circle cx="124" cy="199" r="8" fill="none" stroke="${accent}" stroke-width="2"/>
    <line x1="130" y1="205" x2="137" y2="212" stroke="${accent}" stroke-width="2"/>
    ${label(152, 205, 'Computer Science & Engineering — Dhaka', 14, MUTED)}
    <rect x="818" y="176" width="112" height="46" rx="12" fill="${accent}"/>
    <text x="874" y="205" font-family="${F}" font-size="14" font-weight="700" fill="#0a0d18" text-anchor="middle">Search</text>
    ${[0, 1, 2]
      .map((i) => `<rect x="${952 + i * 0}" y="176" width="0" height="0" fill="none"/>`)
      .join('')}

    <!-- filters -->
    ${['Public', 'Private', 'Eligible', 'Deadline soon']
      .map((t, i) => {
        const x = 96 + i * 136
        const on = i === 2
        return `<rect x="${x}" y="242" width="124" height="32" rx="16" fill="${on ? accent + '2b' : '#ffffff08'}" stroke="${on ? accent : LINE}"/>
          <text x="${x + 62}" y="263" font-family="${F}" font-size="12" font-weight="600" fill="${on ? TEXT : MUTED}" text-anchor="middle">${esc(t)}</text>`
      })
      .join('')}

    <!-- results -->
    ${[
      ['University of Dhaka', 'CSE · Eligible', '92%'],
      ['BUET', 'CSE · Needs GPA 5.0', '78%'],
      ['Dhaka International University', 'CSE · Eligible', '95%'],
    ]
      .map(([n, m, score], i) => {
        const y = 296 + i * 78
        return `<rect x="96" y="${y}" width="620" height="64" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
          <rect x="116" y="${y + 14}" width="36" height="36" rx="10" fill="${accent}26"/>
          ${label(168, y + 30, n, 14, TEXT, 600)}
          ${label(168, y + 48, m, 11, MUTED)}
          <rect x="612" y="${y + 20}" width="84" height="24" rx="12" fill="${accent}1f"/>
          <text x="654" y="${y + 37}" font-family="${F}" font-size="12" font-weight="700" fill="${accent}" text-anchor="middle">${esc(score)}</text>`
      })
      .join('')}

    <!-- steps -->
    <rect x="748" y="296" width="352" height="224" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
    ${label(772, 328, 'Your admission steps', 13, TEXT, 700)}
    ${['Check eligibility', 'Prepare documents', 'Submit application', 'Track result']
      .map((t, i) => {
        const y = 352 + i * 40
        const done = i < 2
        return `<circle cx="788" cy="${y + 10}" r="10" fill="${done ? accent : '#ffffff14'}"/>
          ${done ? `<path d="M783 ${y + 10} l4 4 l7 -8" stroke="#0a0d18" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}
          ${i < 3 ? `<line x1="788" y1="${y + 20}" x2="788" y2="${y + 32}" stroke="#ffffff1f" stroke-width="2"/>` : ''}
          ${label(810, y + 15, t, 12, done ? TEXT : MUTED, done ? 600 : 400)}`
      })
      .join('')}`,

  /* ---------------- Online LMS — course delivery ------------------- */
  'online-lms': (accent) => `
    ${sidebar(accent, ['Courses', 'Lessons', 'Exams', 'Students', 'Certificates'])}
    <rect x="282" y="176" width="500" height="258" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
    <rect x="282" y="176" width="500" height="190" rx="12" fill="${accent}1a"/>
    <circle cx="532" cy="268" r="34" fill="${accent}"/>
    <path d="M522 252 l24 16 l-24 16 z" fill="#0a0d18"/>
    ${label(302, 394, 'Lesson 4 — Building REST APIs', 14, TEXT, 600)}
    ${bar(302, 408, 460, 7, '#ffffff14', 4)}
    ${bar(302, 408, 290, 7, accent, 4)}

    <rect x="806" y="176" width="292" height="258" rx="12" fill="${PANEL_2}" stroke="${LINE}"/>
    ${label(830, 208, 'Course content', 13, TEXT, 700)}
    ${[0, 1, 2, 3, 4]
      .map((i) => {
        const y = 230 + i * 40
        const done = i < 3
        return `<rect x="830" y="${y}" width="244" height="32" rx="8" fill="${i === 3 ? accent + '1f' : '#ffffff08'}"/>
          <circle cx="848" cy="${y + 16}" r="7" fill="${done ? accent : '#ffffff22'}"/>
          ${bar(866, y + 12, [120, 150, 96, 134, 110][i], 8, '#ffffff2b', 4)}`
      })
      .join('')}

    ${[
      ['Enrolled', '3,420'],
      ['Completion', '68%'],
      ['Exams taken', '9,118'],
      ['Certificates', '1,205'],
    ]
      .map(([t, v], i) => statCard(282 + i * 208, 456, 192, t, v, accent, ''))
      .join('')}`,

  /* ---------------- OTA CRM — real-time task board ----------------- */
  'ota-crm': (accent) => `
    ${sidebar(accent, ['Pipeline', 'Tasks', 'Bookings', 'Reviews', 'Agents'])}
    ${label(282, 186, 'Live task board', 18, TEXT, 700)}
    <circle cx="430" cy="180" r="5" fill="#34d399"/>
    ${label(442, 185, 'live', 12, '#34d399', 600)}

    ${['New enquiry', 'In progress', 'Awaiting payment', 'Done']
      .map((col, c) => {
        const x = 282 + c * 210
        const cards = [3, 2, 2, 3][c]
        return `<rect x="${x}" y="212" width="194" height="376" rx="12" fill="#ffffff06" stroke="${LINE}"/>
          ${label(x + 18, 240, col, 12, MUTED, 700)}
          <rect x="${x + 150}" y="226" width="26" height="18" rx="9" fill="#ffffff14"/>
          <text x="${x + 163}" y="239" font-family="${F}" font-size="10" fill="${MUTED}" text-anchor="middle">${cards}</text>
          ${Array.from({ length: cards })
            .map((_, i) => {
              const y = 256 + i * 92
              const hot = c === 1 && i === 0
              return `<rect x="${x + 14}" y="${y}" width="166" height="80" rx="10" fill="${PANEL_2}" stroke="${hot ? accent : LINE}"/>
                ${bar(x + 30, y + 16, 104, 9, '#ffffff33', 4)}
                ${bar(x + 30, y + 32, 72, 7, '#ffffff1c', 4)}
                <circle cx="${x + 38}" cy="${y + 58}" r="9" fill="${accent}33"/>
                <circle cx="${x + 54}" cy="${y + 58}" r="9" fill="#ffffff17"/>
                <rect x="${x + 112}" y="${y + 50}" width="54" height="17" rx="8" fill="${hot ? accent + '33' : '#ffffff0f'}"/>`
            })
            .join('')}`
      })
      .join('')}`,
}

/* ------------------------------------------------------------------ */

const projects = [
  { id: 'bd-funnel-builder', name: 'BD Funnel Builder', kind: 'SaaS · Website builder', accent: '#7c5cff', file: 'builder.ts' },
  { id: 'coaching-manager', name: 'Coaching Manager', kind: 'Education · Management', accent: '#2dd4bf', file: 'dashboard.vue' },
  { id: 'mcq-boss', name: 'MCQ Boss', kind: 'EdTech · Exam platform', accent: '#f59e0b', file: 'exam.vue' },
  { id: 'admission-assistant', name: 'Admission Assistant', kind: 'EdTech · Admission guide', accent: '#60a5fa', file: 'admission.vue' },
  { id: 'online-lms', name: 'Online LMS', kind: 'Education · Courses', accent: '#a78bfa', file: 'course.vue' },
  { id: 'ota-crm', name: 'OTA CRM', kind: 'CRM · Travel', accent: '#34d399', file: 'board.ts' },
]

;(async () => {
  for (const p of projects) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs>
        <radialGradient id="g1" cx="12%" cy="0%" r="70%">
          <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="${p.accent}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="g2" cx="92%" cy="100%" r="60%">
          <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="${p.accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="${INK}"/>
      <rect width="${W}" height="${H}" fill="url(#g1)"/>
      <rect width="${W}" height="${H}" fill="url(#g2)"/>
      ${heading(p.name, p.kind, p.accent)}
      ${frame(p.file, p.accent)}
      ${covers[p.id](p.accent)}
    </svg>`

    const out = path.join(OUT, `${p.id}.webp`)
    const info = await sharp(Buffer.from(svg)).webp({ quality: 86 }).toFile(out)
    console.log(`${p.id}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB`)
  }
})().catch((e) => {
  console.error('FAILED:', e.message)
  process.exit(1)
})
