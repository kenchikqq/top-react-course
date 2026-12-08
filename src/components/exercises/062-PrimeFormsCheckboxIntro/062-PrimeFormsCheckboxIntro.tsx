import { useState } from 'react';

export default function PrimeFormsCheckboxIntro() {
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState('');
  const [known, setKnown] = useState<string[]>([]);
  const languages = ['HTML', 'CSS', 'JS'];
  function toggle(lang: string) {
    setKnown(
      known.includes(lang)
        ? known.filter((item) => item !== lang)
        : [...known, lang],
    );
  }
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        Поприветствовать
      </label>
      <button onClick={() => setMessage(checked ? 'Привет!' : 'До свидания!')}>
        Показать
      </button>
      <p>{message}</p>
      <h3>Какие языки вы знаете?</h3>
      {languages.map((lang) => (
        <label key={lang}>
          <input
            type="checkbox"
            checked={known.includes(lang)}
            onChange={() => toggle(lang)}
          />
          {lang}
        </label>
      ))}
      {languages.map((lang) => (
        <p key={lang}>
          {lang} — {known.includes(lang) ? 'знаю' : 'не знаю'}
        </p>
      ))}
    </div>
  );
}
