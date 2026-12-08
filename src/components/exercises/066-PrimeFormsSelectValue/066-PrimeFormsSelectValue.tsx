import { useState } from 'react';

export default function PrimeFormsSelectValue() {
  const [age, setAge] = useState('');
  return (
    <div>
      <label>
        Ваш возраст{' '}
        <select value={age} onChange={(e) => setAge(e.target.value)}>
          <option value="">Выберите группу</option>
          <option value="0–12">От 0 до 12 лет</option>
          <option value="13–17">От 13 до 17 лет</option>
          <option value="18–25">От 18 до 25 лет</option>
          <option value="старше 25">Старше 25 лет</option>
        </select>
      </label>
      {age && <p>Возрастная группа: {age} лет</p>}
    </div>
  );
}
