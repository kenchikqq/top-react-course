import { useState } from 'react';

export default function PrimeStatesBooleanValue() {
  const [banned, setBanned] = useState(false);
  return (
    <div>
      <p>{banned ? 'Пользователь заблокирован' : 'Пользователь активен'}</p>
      {banned ? (
        <button onClick={() => setBanned(false)}>Разбанить</button>
      ) : (
        <button onClick={() => setBanned(true)}>Забанить</button>
      )}
    </div>
  );
}
