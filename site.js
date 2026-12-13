const root = document.documentElement
const toggle = document.querySelector('#theme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
let manual = false
function theme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light'
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  toggle.setAttribute('aria-label', label)
  toggle.title = label
  toggle.querySelector('path').setAttribute('d', dark
    ? 'M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0 M12 0v4m0 16v4M0 12h4m16 0h4M4 4l2.5 2.5m11 11L20 20M4 20l2.5-2.5m11-11L20 4'
    : 'M21 14A9.4 9.4 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z')
}
theme(prefersDark.matches)
toggle.hidden = false
toggle.addEventListener('click', () => {
  manual = true
  theme(root.dataset.theme !== 'dark')
})
prefersDark.addEventListener('change', e => { if (!manual) theme(e.matches) })

const example = document.querySelector('#example')
const inputs = [...example.querySelectorAll('input')]
const csv = document.querySelector('#csv')
const count = document.querySelector('#count')
const download = document.querySelector('#download')
function update() {
  const rows = inputs.filter(row => row.checked)
  const contents = ['id,name', ...rows.map(row => [row.value, row.dataset.name].join(','))]
  count.textContent = rows.length + (rows.length === 1 ? ' row' : ' rows')
  csv.textContent = rows.length ? contents.join('\r\n') : 'Select at least one row.'
  download.disabled = rows.length === 0
}
example.addEventListener('change', update)
document.querySelector('#reset').addEventListener('click', () => {
  inputs.forEach(input => { input.checked = input.defaultChecked })
  update()
})
download.addEventListener('click', () => {
  const file = new Blob([csv.textContent + '\r\n'], {type:'text/csv;charset=utf-8'})
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'selection.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
})
update()
example.hidden = false

const note = document.querySelector('#note')
function reveal(hash) {
  if (!['#note', '#example'].includes(hash)) return
  note.open = true
  requestAnimationFrame(() => {
    const target = document.querySelector(hash)
    target.scrollIntoView({block:'start'})
    if (hash === '#example') target.focus({preventScroll:true})
  })
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => reveal(link.hash))
})
window.addEventListener('hashchange', () => reveal(location.hash))
note.addEventListener('toggle', () => {
  if (!note.open && ['#note', '#example'].includes(location.hash)) {
    history.replaceState(null, '', location.pathname + location.search)
  }
})
reveal(location.hash)
