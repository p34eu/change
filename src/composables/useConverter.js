import { EUR_TO_BGN } from './constants.js';

export function convertEURtoBGN(eur) {
  return +(eur * EUR_TO_BGN).toFixed(2);
}

export function convertBGNtoEUR(bgn) {
  return +(bgn / EUR_TO_BGN).toFixed(2);
}
