const theme = document.querySelector('#theme')
const root = document.documentElement
theme.setAttribute('aria-pressed', root.dataset.theme === 'light')
theme.onclick = () => {
  const light = root.dataset.theme !== 'light'
  root.dataset.theme = light ? 'light' : 'dark'
  theme.setAttribute('aria-pressed', light)
  try { localStorage.setItem('theme', root.dataset.theme) } catch {}
}

const card = document.querySelector('main')
const aurora = document.querySelector('.aurora')
const motion = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
card.onpointermove = event => {
  if (!motion.matches) return
  const rect = card.getBoundingClientRect()
  aurora.style.setProperty('--x', ((event.clientX - rect.left) / rect.width - .5) * 20 + 'px')
  aurora.style.setProperty('--y', ((event.clientY - rect.top) / rect.height - .5) * 18 + 'px')
}
card.onpointerleave = () => aurora.removeAttribute('style')

const flip = document.querySelector('#flip')
const details = document.querySelector('#details')
flip.onclick = () => {
  const flipped = details.classList.toggle('flipped')
  details.querySelector('.front').inert = flipped
  details.querySelector('.back').inert = !flipped
  flip.setAttribute('aria-expanded', flipped)
  flip.querySelector('span').textContent = flipped ? 'Back to profile' : 'About me'
}

const email = document.querySelector('input')
const copyButton = document.querySelector('#copy')
const label = copyButton.querySelector('span')
let timer
copyButton.onclick = async () => {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(email.value)
    email.hidden = true
    label.textContent = 'Copied!'
    timer = setTimeout(() => label.textContent = 'Copy email', 2200)
  } catch {
    email.hidden = false
    email.focus()
    email.select()
    label.textContent = 'Copy below'
  }
}

const contact = ['BEGIN:VCARD','VERSION:3.0','N:Raj;Rohan;;;','FN:Rohan Raj',
  'TITLE:Frontend Developer','EMAIL:'+email.value,'END:VCARD',''].join('\r\n')
document.querySelector('a').href = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(contact)

