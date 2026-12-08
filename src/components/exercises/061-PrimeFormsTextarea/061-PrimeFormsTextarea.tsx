import { useState } from 'react';
const letters = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
const latin = [
  'a',
  'b',
  'v',
  'g',
  'd',
  'e',
  'yo',
  'zh',
  'z',
  'i',
  'y',
  'k',
  'l',
  'm',
  'n',
  'o',
  'p',
  'r',
  's',
  't',
  'u',
  'f',
  'kh',
  'ts',
  'ch',
  'sh',
  'shch',
  '',
  'y',
  '',
  'e',
  'yu',
  'ya',
];
function translit(text: string) {
  return text.replace(/[а-яё]/gi, (letter) => {
    const lower = letter.toLowerCase();
    const result = latin[letters.indexOf(lower)] ?? letter;
    return letter === lower
      ? result
      : result.slice(0, 1).toUpperCase() + result.slice(1);
  });
}
export default function PrimeFormsTextarea() {
  const [text, setText] = useState('');
  const [numbers, setNumbers] = useState('');
  const sum = numbers
    .split('\n')
    .reduce((total, row) => total + Number(row.trim().replace(',', '.')), 0);
  return (
    <div>
      <textarea
        placeholder="Русский текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Транслит: {translit(text)}</p>
      <textarea
        placeholder="По одному числу в строке"
        value={numbers}
        onChange={(e) => setNumbers(e.target.value)}
      />
      <p>{Number.isFinite(sum) ? 'Сумма: ' + sum : 'Проверьте числа'}</p>
    </div>
  );
}
