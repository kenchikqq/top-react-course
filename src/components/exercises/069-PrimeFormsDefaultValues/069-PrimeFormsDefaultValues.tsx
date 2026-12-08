import { useState } from 'react';

export default function PrimeFormsDefaultValues() {
  const [value] = useState('Привет');
  const [checked] = useState(true);
  return (
    <div>
      <input aria-label="Текст" defaultValue={value} />
      <label>
        <input type="checkbox" defaultChecked={checked} />
        Получать уведомления
      </label>
    </div>
  );
}
