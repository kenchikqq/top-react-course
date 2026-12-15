import { useRef, useState } from 'react';

function StateExample() {
  const [text, setText] = useState('text');

  return (
    <section>
      <h3>Состояние (useState)</h3>
      <p>{text}</p>
      <button onClick={() => setText((value) => value + '!')}>
        Добавить !
      </button>
    </section>
  );
}

function RefExample() {
  const text = useRef('text');

  function addMark() {
    text.current += '!';
    console.log(text.current);
  }

  return (
    <section>
      <h3>Реф (useRef)</h3>
      <p>{text.current}</p>
      <button onClick={addMark}>Добавить !</button>
      <p>
        Откройте консоль браузера, чтобы увидеть новое значение после каждого
        нажатия.
      </p>
    </section>
  );
}

export default function SupremeHooksUseRef() {
  return (
    <>
      <StateExample />
      <hr />
      <RefExample />
    </>
  );
}
