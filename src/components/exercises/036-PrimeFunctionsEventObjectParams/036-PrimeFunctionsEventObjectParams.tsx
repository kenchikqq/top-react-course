import type { MouseEvent } from 'react';
export default function PrimeFunctionsEventObjectParams() {
  function last(a: string, b: string, event: MouseEvent) {
    console.log(a, b, event);
  }
  function first(event: MouseEvent, a: string, b: string) {
    console.log(event, a, b);
  }
  function middle(a: string, event: MouseEvent, b: string) {
    console.log(a, event, b);
  }
  return (
    <div>
      <p>
        При клике React передаёт событие в обработчик. Стрелочная функция
        передаёт его вместе с двумя строками в нужном порядке. Результат виден в
        консоли.
      </p>
      <button onClick={(e) => last('aaa', 'bbb', e)}>Событие в конце</button>
      <button onClick={(e) => first(e, 'aaa', 'bbb')}>В начале</button>
      <button onClick={(e) => middle('aaa', e, 'bbb')}>В середине</button>
    </div>
  );
}
