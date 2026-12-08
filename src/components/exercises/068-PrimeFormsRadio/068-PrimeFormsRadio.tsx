import { useState } from 'react';

const PrimeFormsRadio = () => {
  const [value, setValue] = useState('');
  const [language, setLanguage] = useState('');

  return (
    <div>
      {['1', '2', '3'].map((item) => (
        <label key={item}>
          <input
            type="radio"
            name="number"
            value={item}
            checked={value === item}
            onChange={(event) => setValue(event.target.value)}
          />
          {item}
        </label>
      ))}
      <p>Ваш выбор: {value}</p>
      <p>Любимый язык программирования:</p>
      {['JavaScript', 'Python', 'Java'].map((item) => (
        <label key={item}>
          <input
            type="radio"
            name="language"
            value={item}
            checked={language === item}
            onChange={(event) => setLanguage(event.target.value)}
          />
          {item}
        </label>
      ))}
      <p>
        Ваш выбор: {language} {language === 'JavaScript' && 'Отличный выбор!'}
      </p>
    </div>
  );
};

export default PrimeFormsRadio;
