import { useState } from 'react';
function Temperatures() {
  const [temp, setTemp] = useState({ scale: 'C', value: '0' });
  const n = Number(temp.value);
  const celsius =
    temp.scale === 'C' || temp.value === ''
      ? temp.value
      : Number((((n - 32) * 5) / 9).toFixed(4));
  const fahrenheit =
    temp.scale === 'F' || temp.value === ''
      ? temp.value
      : Number(((n * 9) / 5 + 32).toFixed(4));
  return (
    <section>
      <h3>Перевод температуры</h3>
      <label>
        Цельсий, °C{' '}
        <input
          type="number"
          value={celsius}
          onChange={(e) => setTemp({ scale: 'C', value: e.target.value })}
        />
      </label>
      <label>
        Фаренгейт, °F{' '}
        <input
          type="number"
          value={fahrenheit}
          onChange={(e) => setTemp({ scale: 'F', value: e.target.value })}
        />
      </label>
    </section>
  );
}

function Calculator() {
  const [nums, setNums] = useState([1, 2, 3]);
  const [value, setValue] = useState('');
  const sum = nums.reduce((total, num) => total + num, 0);
  function addNumber() {
    if (value === '') return;
    setNums([...nums, Number(value)]);
    setValue('');
  }
  return (
    <section>
      <h3>Сумма чисел</h3>
      <p>
        Отдельный стейт для суммы может устареть при изменении массива. Поэтому
        сумму считаю из текущих чисел.
      </p>
      <p>Числа: {nums.join(', ')}</p>
      <input
        type="number"
        placeholder="Новое число"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={addNumber}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur();
        }}
      />
      <p>Сумма: {sum}</p>
    </section>
  );
}

function Notes() {
  const [notes, setNotes] = useState(['1', '2', '3', '4', '5']);
  const [index, setIndex] = useState(0);
  return (
    <section>
      <h3>Редактирование массива</h3>
      <p>
        Раньше значение хранилось и в массиве, и в поле ввода. Теперь храню
        только массив и индекс выбранного элемента. Нажмите на число, чтобы его
        изменить.
      </p>
      <div>
        {notes.map((note, i) => (
          <button
            key={i}
            aria-pressed={i === index}
            disabled={i === index}
            onClick={() => setIndex(i)}
          >
            {note || 'Пусто'}
          </button>
        ))}
      </div>
      <label>
        Элемент № {index + 1}{' '}
        <input
          value={notes[index] ?? ''}
          onChange={(e) =>
            setNotes(
              notes.map((note, i) => (i === index ? e.target.value : note)),
            )
          }
        />
      </label>
    </section>
  );
}
export default function PrimeConceptsTruthOneSource() {
  return (
    <>
      <Temperatures />
      <hr />
      <Calculator />
      <hr />
      <Notes />
    </>
  );
}
