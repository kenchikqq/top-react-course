import { useState } from 'react';

export default function PrimeDataArrayOperations() {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);
  const [items, setItems] = useState(['Первый', 'Второй', 'Третий']);
  const [selected, setSelected] = useState<number | null>(null);
  const [text, setText] = useState('');
  function save() {
    if (selected === null) return;
    setItems(items.map((item, i) => (i === selected ? text : item)));
    setSelected(null);
  }
  return (
    <div>
      <h3>Нажмите на число, чтобы возвести его в квадрат</h3>
      <ul>
        {numbers.map((value, i) => (
          <li
            key={i}
            onClick={() =>
              setNumbers(numbers.map((n, j) => (i === j ? n * n : n)))
            }
          >
            <button className="plain">{value}</button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setNumbers(numbers.filter((_, j) => i !== j));
              }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
      <h3>Редактирование списка</h3>
      <ul>
        {items.map((item, i) => (
          <li
            key={i}
            onClick={() => {
              setSelected(i);
              setText(item);
            }}
          >
            <button className="plain">{item || 'Без названия'}</button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setItems(items.filter((_, j) => j !== i));
                setSelected(null);
                setText('');
              }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
      <input
        disabled={selected === null}
        placeholder="Выберите строку"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={save}
      />
      <button
        onClick={() => {
          setItems([...items].reverse());
          setSelected(null);
        }}
      >
        Перевернуть список
      </button>
    </div>
  );
}
