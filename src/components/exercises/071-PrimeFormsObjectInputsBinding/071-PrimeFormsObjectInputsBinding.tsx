import { useState } from 'react';

export default function PrimeFormsObjectInputsBinding() {
  const [date, setDate] = useState({ year: '2025', month: '12', day: '31' });
  const year = Number(date.year),
    month = Number(date.month),
    day = Number(date.day);
  const current = new Date(year, month - 1, day);
  const valid =
    current.getFullYear() === year &&
    current.getMonth() === month - 1 &&
    current.getDate() === day;
  return (
    <div>
      <label>
        Год{' '}
        <input
          type="number"
          value={date.year}
          onChange={(e) => setDate({ ...date, year: e.target.value })}
        />
      </label>
      <label>
        Месяц{' '}
        <input
          type="number"
          value={date.month}
          onChange={(e) => setDate({ ...date, month: e.target.value })}
        />
      </label>
      <label>
        День{' '}
        <input
          type="number"
          value={date.day}
          onChange={(e) => setDate({ ...date, day: e.target.value })}
        />
      </label>
      <p>
        {valid
          ? current.toLocaleDateString('ru-RU') +
            ', ' +
            current.toLocaleDateString('ru-RU', { weekday: 'long' })
          : 'Такой даты нет'}
      </p>
    </div>
  );
}
