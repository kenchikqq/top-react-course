export function getDigitsSum(num: number) {
  return String(Math.abs(num))
    .split('')
    .reduce((sum, digit) => sum + Number(digit), 0);
}
