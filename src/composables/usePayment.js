import { EUR_TO_BGN } from './constants.js'

export function calculateChange(total, payment, totalCurrency, payCurrency) {
  // Преобразуваме входните стойности към числа
  const t = parseFloat(total) || 0
  const p = parseFloat(payment) || 0

  // Преобразуваме към BGN според валутата
  const totalBGN = totalCurrency === '€' ? t * EUR_TO_BGN : t
  const paymentBGN = payCurrency === '€' ? p * EUR_TO_BGN : p

  // Изчисляваме ресто
  const changeBGN = +(paymentBGN - totalBGN).toFixed(2)
  const changeEUR = +(changeBGN / EUR_TO_BGN).toFixed(2)

  return {
    changeBGN,
    changeEUR
  }
}
