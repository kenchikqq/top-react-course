import { useState } from 'react';
type TempProps = { temp: string; setTemp: (value: string) => void };

function TempInp({ temp, setTemp }: TempProps) {
  return (
    <label>
      Температура, °C{' '}
      <input
        type="number"
        value={temp}
        onChange={(e) => setTemp(e.target.value)}
      />
    </label>
  );
}

function Verdict({ temp }: { temp: string }) {
  if (temp === '') return <p>Введите температуру.</p>;
  const value = Number(temp);
  if (value < 0) return <p>Вода в твёрдом состоянии (лёд).</p>;
  if (value === 0)
    return <p>Температура плавления льда. Возможны лёд и вода.</p>;
  if (value < 100) return <p>Вода в жидком состоянии.</p>;
  if (value === 100) return <p>Температура кипения. Возможны вода и пар.</p>;
  return <p>Вода в газообразном состоянии (пар).</p>;
}

function Calculator() {
  const [temp, setTemp] = useState('20');
  return (
    <section>
      <h3>Состояние воды при нормальном давлении</h3>
      <TempInp temp={temp} setTemp={setTemp} />
      <Verdict temp={temp} />
    </section>
  );
}

function TicketCount({
  count,
  change,
}: {
  count: number;
  change: (n: number) => void;
}) {
  return (
    <div>
      <button disabled={count === 0} onClick={() => change(count - 1)}>
        −
      </button>
      {count} <button onClick={() => change(count + 1)}>+</button>
    </div>
  );
}
function Total({ count }: { count: number }) {
  return <p>К оплате: {count * 350} ₽</p>;
}
function Tickets() {
  const [count, setCount] = useState(1);
  return (
    <section>
      <h3>Билеты в кино по 350 ₽</h3>
      <TicketCount count={count} change={setCount} />
      <Total count={count} />
    </section>
  );
}

function Search({
  query,
  change,
}: {
  query: string;
  change: (text: string) => void;
}) {
  return (
    <input
      type="search"
      placeholder="Название города"
      value={query}
      onChange={(e) => change(e.target.value)}
    />
  );
}
function CityList({ query }: { query: string }) {
  const cities = ['Екатеринбург', 'Казань', 'Пермь', 'Тюмень'];
  const found = cities.filter((city) =>
    city.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return found.length ? (
    <ul>
      {found.map((city) => (
        <li key={city}>{city}</li>
      ))}
    </ul>
  ) : (
    <p>Город не найден</p>
  );
}
function Cities() {
  const [query, setQuery] = useState('');
  return (
    <section>
      <h3>Поиск города</h3>
      <Search query={query} change={setQuery} />
      <CityList query={query} />
    </section>
  );
}

function FontSize({
  size,
  change,
}: {
  size: number;
  change: (value: number) => void;
}) {
  return (
    <label>
      Размер шрифта{' '}
      <input
        type="range"
        min="12"
        max="36"
        value={size}
        onChange={(e) => change(Number(e.target.value))}
      />{' '}
      {size} px
    </label>
  );
}
function Preview({ size }: { size: number }) {
  return <p style={{ fontSize: size }}>Пример текста</p>;
}
function FontSettings() {
  const [size, setSize] = useState(18);
  return (
    <section>
      <h3>Настройка шрифта</h3>
      <FontSize size={size} change={setSize} />
      <Preview size={size} />
    </section>
  );
}
export default function PrimeConceptsLiftingStateUp() {
  return (
    <>
      <Calculator />
      <hr />
      <Tickets />
      <hr />
      <Cities />
      <hr />
      <FontSettings />
    </>
  );
}
