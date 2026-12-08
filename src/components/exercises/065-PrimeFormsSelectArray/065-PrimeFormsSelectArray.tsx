import { useState } from 'react';

export default function PrimeFormsSelectArray() {
  const cities = ['Екатеринбург', 'Казань', 'Пермь', 'Тюмень'];
  const [city, setCity] = useState(cities[0]);
  return (
    <div>
      <select
        aria-label="Город"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        {cities.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
      <p>Выбранный город: {city}</p>
    </div>
  );
}
