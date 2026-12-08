export default function PrimeFunctionsEventObject() {
  return (
    <div>
      <p>Результат клика появится в консоли браузера.</p>
      <button onClick={(event) => console.log(event)}>Вывести событие</button>
      <button onClick={(event) => console.log(event.target)}>
        Вывести элемент
      </button>
    </div>
  );
}
