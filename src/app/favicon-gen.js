// This generates a cloud SVG favicon
const fs = require('fs')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1565c0"/>
      <stop offset="100%" style="stop-color:#29b6f6"/>
    </linearGradient>
  </defs>
  <rect width="32" height="32" rx="8" fill="url(#g)"/>
  <path d="M23 19.5H10.5C8.57 19.5 7 17.93 7 16c0-1.68 1.22-3.08 2.84-3.42C9.94 10.55 11.37 9 13.25 9c1.01 0 1.92.42 2.58 1.09C16.41 9.42 17.45 9 18.5 9c2.21 0 4 1.79 4 4 0 .07 0 .14-.01.21C23.97 13.57 25 14.65 25 16c0 1.93-1.57 3.5-3.5 3.5h1.5z" fill="white"/>
</svg>`
fs.writeFileSync('/home/claude/ck3/public/favicon.svg', svg)
console.log('SVG favicon created')
