import { useState } from 'react';

export default function PrimeFormsSelectIntro() {
  const [city, setCity] = useState('Екатеринбург');
  return (
    <div>
      <select
        aria-label="Город"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option>Екатеринбург</option>
        <option>Пермь</option>
        <option>Тюмень</option>
      </select>
      <p>Выбранный город: {city}</p>
    </div>
  );
}
