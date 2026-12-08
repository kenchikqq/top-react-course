import { useState } from 'react';

const PrimeFormsData = () => {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [result, setResult] = useState<number | string>('');
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000,
  )
    .toISOString()
    .slice(0, 10);
  const [date1, setDate1] = useState(localDate);
  const [date2, setDate2] = useState(localDate);
  const [days, setDays] = useState<number | string>('');
  const [digits, setDigits] = useState('');
  const [digitSum, setDigitSum] = useState<number | string>('');
  const [number, setNumber] = useState('');
  const [divisorProduct, setDivisorProduct] = useState<number | string>('');

  function findDays() {
    if (!date1 || !date2) {
      setDays('');
      return;
    }
    setDays(Math.abs(Date.parse(date1) - Date.parse(date2)) / 86400000);
  }

  function sumDigits() {
    const sum = digits
      .replace(/\D/g, '')
      .split('')
      .reduce((total, digit) => total + Number(digit), 0);
    setDigitSum(digits === '' ? '' : sum);
  }

  function multiplyDivisors() {
    const value = Number(number);
    if (!Number.isSafeInteger(value) || value <= 0) {
      setDivisorProduct('Введите натуральное число');
      return;
    }
    let product = 1;
    for (let i = 1; i * i <= value; i++) {
      if (value % i === 0) {
        product *= i;
        if (i * i !== value) product *= value / i;
        if (!Number.isFinite(product)) break;
      }
    }
    setDivisorProduct(
      Number.isFinite(product) ? product : 'Слишком большое число',
    );
  }

  return (
    <div>
      <h3>Сумма и произведение</h3>
      <input
        placeholder="Первое число"
        type="number"
        value={first}
        onChange={(event) => setFirst(event.target.value)}
      />
      <input
        placeholder="Второе число"
        type="number"
        value={second}
        onChange={(event) => setSecond(event.target.value)}
      />
      <button onClick={() => setResult(Number(first) + Number(second))}>
        Сложить
      </button>
      <button onClick={() => setResult(Number(first) * Number(second))}>
        Умножить
      </button>
      <p>Результат: {result}</p>

      <h3>Разница между датами</h3>
      <input
        aria-label="Начальная дата"
        type="date"
        value={date1}
        onChange={(event) => setDate1(event.target.value)}
      />
      <input
        aria-label="Конечная дата"
        type="date"
        value={date2}
        onChange={(event) => setDate2(event.target.value)}
      />
      <button onClick={findDays}>Найти разницу</button>
      <p>Разница в днях: {days}</p>

      <h3>Вычисления при потере фокуса</h3>
      <input
        type="number"
        value={digits}
        onChange={(event) => setDigits(event.target.value)}
        onBlur={sumDigits}
        placeholder="Число"
      />
      <p>Сумма цифр: {digitSum}</p>
      <input
        type="number"
        value={number}
        onChange={(event) => setNumber(event.target.value)}
        onBlur={multiplyDivisors}
        placeholder="Натуральное число"
      />
      <p>Произведение делителей: {divisorProduct}</p>
    </div>
  );
};

export default PrimeFormsData;
