import { useState } from 'react';

export default function PrimeFormsInputIntro() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  return (
    <div>
      <input
        placeholder="Первый текст"
        value={first}
        onChange={(e) => setFirst(e.target.value)}
      />
      <input
        placeholder="Второй текст"
        value={second}
        onChange={(e) => setSecond(e.target.value)}
      />
      <p>{first}</p>
      <p>{second}</p>
    </div>
  );
}
