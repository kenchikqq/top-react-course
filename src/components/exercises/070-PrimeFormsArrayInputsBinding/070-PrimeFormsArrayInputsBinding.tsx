import { useState } from 'react';

export default function PrimeFormsArrayInputsBinding() {
  const [values, setValues] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9].map(String));
  const entered = values.filter((v) => v !== '');
  const average = entered.length
    ? entered.reduce((sum, v) => sum + Number(v), 0) / entered.length
    : null;
  function change(index: number, value: string) {
    setValues(values.map((item, i) => (index === i ? value : item)));
  }
  return (
    <div>
      {values.map((v, i) => (
        <input
          key={i}
          type="number"
          aria-label={'Число ' + (i + 1)}
          value={v}
          onChange={(e) => change(i, e.target.value)}
        />
      ))}
      <p>Среднее арифметическое: {average ?? '—'}</p>
    </div>
  );
}
