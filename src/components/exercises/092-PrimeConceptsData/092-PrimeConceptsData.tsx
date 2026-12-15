import { useState } from 'react';
function Test({
  data,
  onChange,
}: {
  data: string;
  onChange: (text: string) => void;
}) {
  const [isEdit, setIsEdit] = useState(false);
  let elem;
  if (isEdit) {
    elem = (
      <input
        aria-label="Имя"
        value={data}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  } else {
    elem = <span>{data}</span>;
  }
  return (
    <div>
      {elem}{' '}
      <button onClick={() => setIsEdit(!isEdit)}>
        {isEdit ? 'Готово' : 'Изменить'}
      </button>
    </div>
  );
}
export default function PrimeConceptsData() {
  const [name, setName] = useState('Саша');
  return (
    <>
      <p>
        <code>isEdit</code> — состояние, если компонент сам переключает режим.
        Если режим задаёт родитель, его можно получить через пропс.
      </p>
      <p>
        <code>elem</code> — обычная переменная. При каждом рендере в неё
        записывается поле ввода или текст. С тернарным оператором здесь можно
        использовать <code>const</code>.
      </p>
      <p>
        <code>data</code> — пропс, если значение приходит от родителя. Если
        компонент сам хранит и меняет текст, ему нужен свой стейт. Для
        неизменного текста хватит константы.
      </p>
      <Test data={name} onChange={setName} />
    </>
  );
}
