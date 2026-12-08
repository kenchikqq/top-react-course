import { getDigitsSum } from '../getDigitsSum';
export default function PrimeFunctionsIntro() {
  const sum = getDigitsSum(123);
  return <div>Сумма цифр числа 123 равна {sum}</div>;
}
