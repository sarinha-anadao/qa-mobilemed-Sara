export function gerarCpfValido() {
  const n = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10))

  let d1 = 0
  for (let i = 0; i < 9; i++) {
    d1 += n[i] * (10 - i)
  }
  d1 = 11 - (d1 % 11)
  d1 = d1 >= 10 ? 0 : d1

  let d2 = 0
  for (let i = 0; i < 9; i++) {
    d2 += n[i] * (11 - i)
  }
  d2 += d1 * 2
  d2 = 11 - (d2 % 11)
  d2 = d2 >= 10 ? 0 : d2

  return `${n.join('')}${d1}${d2}`
}