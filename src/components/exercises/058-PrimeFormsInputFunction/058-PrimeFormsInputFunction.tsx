import { useState } from 'react';

export default function PrimeFormsInputFunction() {
  const [age, setAge] = useState('');
  const [temp, setTemp] = useState('');
  return (
    <div>
      <input
        type="number"
        min="0"
        placeholder="Возраст"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <p>
        Год рождения:{' '}
        {age !== '' && Number(age) >= 0
          ? new Date().getFullYear() - Number(age)
          : '—'}
      </p>
      <input
        type="number"
        placeholder="Градусы Фаренгейта"
        value={temp}
        onChange={(e) => setTemp(e.target.value)}
      />
      <p>
        Градусы Цельсия:{' '}
        {temp !== '' ? Number((((Number(temp) - 32) * 5) / 9).toFixed(2)) : '—'}
      </p>
    </div>
  );
}
