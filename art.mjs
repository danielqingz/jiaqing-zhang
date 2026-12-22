// Build decorative vector covers once. These traces are synthetic.
const svg = (body) =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 216" width="480" height="216">' +
  body +
  '</svg>'
const range = (length, draw) =>
  Array.from({ length }, (_, i) => draw(i)).join('')
const n = (x) => Math.round(x * 10) / 10
const glow =
  '<filter id="b" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>'
export function ecg() {
  const beat = (x, width) => Math.exp(-Math.pow(x / width, 2))
  function lead(x, k) {
    const t = ((x + 34) % 171) - 90
    return n(
      104 +
        4 * Math.sin(x / 39) +
        k * 37 -
        (k ? 0.54 : 1) *
          (11 * beat(t + 32, 7) -
            10 * beat(t + 8, 3) +
            62 * beat(t, 2.8) -
            38 * beat(t - 7, 3) +
            20 * beat(t - 38, 12)) +
        Math.sin(x * 2.1) * 0.68 +
        Math.cos(x * 1.53) * 1.25,
    )
  }
  return svg(
    '<defs>' +
      glow +
      '<radialGradient id="r"><stop stop-color="#08454d"/><stop offset="1" stop-color="#071e2b"/></radialGradient><pattern id="g" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" stroke="#40c5c9" stroke-opacity=".23" fill="none"/><circle r="1.7" fill="#70ffe7" opacity=".48"/></pattern></defs><rect width="480" height="216" fill="url(#r)"/><rect width="480" height="216" fill="url(#g)"/>' +
      [-2, -1, 1, 2, 0]
        .map((k) => {
          const d = range(
            481,
            (i) => (i ? 'L' : 'M') + i + ' ' + lead(i + k * 17, k),
          )
          return (
            '<g fill="none" opacity="' +
            (k ? 0.37 / Math.abs(k) : 1) +
            '" stroke-linejoin="round"><path d="' +
            d +
            '" stroke="#04ffcd" stroke-width="5" filter="url(#b)"/><path d="' +
            d +
            '" stroke="' +
            (k ? '#1ae5cf' : '#72ffe0') +
            '" stroke-width="' +
            (k ? 1 : 2.1) +
            '"/></g>'
          )
        })
        .join('') +
      range(
        3,
        (i) =>
          '<circle cx="' +
          (56 + i * 171) +
          '" cy="' +
          lead(56 + i * 171, 0) +
          '" r="3.2" fill="#d9fff5"/><circle cx="' +
          (56 + i * 171) +
          '" cy="' +
          lead(56 + i * 171, 0) +
          '" r="7.5" fill="none" stroke="#58ffcc" opacity=".55"/>',
      ),
  )
}
export function spectrum() {
  return svg(
    '<defs><radialGradient id="r"><stop stop-color="#472677"/><stop offset="1" stop-color="#171433"/></radialGradient><linearGradient id="l"><stop stop-color="#8382ff"/><stop offset=".5" stop-color="#dc99ff"/><stop offset="1" stop-color="#8362ff"/></linearGradient></defs><rect width="480" height="216" fill="url(#r)"/>' +
      range(50, (j) => {
        const d = range(64, (i) => {
          const x = i * 8 - 12
          const y =
            77 +
            j * 1.92 +
            Math.sin(x / 47 + j * 0.11) * 16 +
            Math.sin(x / 93 - j * 0.07) * 10 -
            68 *
              Math.exp(-(((x - 300 + j * 1.65) / 55) ** 2)) *
              Math.sin(j * 0.065 + 1.1) -
            34 * Math.exp(-(((x - 80 - j * 2) / 41) ** 2)) * Math.cos(j * 0.1)
          return (i ? 'L' : 'M') + x + ' ' + n(y)
        })
        return (
          '<path d="' +
          d +
          '" stroke="url(#l)" opacity="' +
          (0.33 + 0.55 * Math.sin((j / 50) * Math.PI)).toFixed(2) +
          '" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="0.35 3.7"/>'
        )
      }),
  )
}
