import { useState } from 'react';

const PrimeDataArrayAdding = () => {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);
  const [texts, setTexts] = useState(['Первый', 'Второй']);
  const [text, setText] = useState('');

  function addText() {
    if (!text.trim()) return;
    setTexts([...texts, text]);
    setText('');
  }

  return (
    <div>
      <ul>
        {numbers.map((number, index) => (
          <li key={index}>{number}</li>
        ))}
      </ul>
      <button onClick={() => setNumbers([...numbers, numbers.length + 1])}>
        Добавить число
      </button>
      <ul>
        {texts.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <input value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={addText}>Добавить текст</button>
    </div>
  );
};

export default PrimeDataArrayAdding;
