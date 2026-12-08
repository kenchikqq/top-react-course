import { useState } from 'react';

export default function PrimeFormsInputOutput() {
  const [text, setText] = useState('');
  return (
    <div>
      <input
        placeholder="Введите текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Количество символов: {text.length}</p>
    </div>
  );
}
