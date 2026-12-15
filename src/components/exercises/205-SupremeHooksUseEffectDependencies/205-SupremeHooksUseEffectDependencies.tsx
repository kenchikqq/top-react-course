import { useState } from 'react';
import { useEffect } from 'react';
const key = 'top-react-course:username';
function readName() {
  try {
    return localStorage.getItem(key) ?? '';
  } catch {
    return '';
  }
}
export default function SupremeHooksUseEffectDependencies() {
  const [name, setName] = useState(readName);
  const [error, setError] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(key, name);
      setError(false);
    } catch {
      setError(true);
    }
  }, [name]);
  return (
    <>
      <label>
        Имя{' '}
        <input
          placeholder="Введите имя"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <p>
        {error
          ? 'Браузер не разрешил сохранить имя.'
          : 'Имя сохраняется в этом браузере. Обновите страницу, чтобы проверить.'}
      </p>
    </>
  );
}
