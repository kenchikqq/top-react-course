import { useContext } from 'react';
import { MyContext } from './MyContext.js';

export default function App() {
  const age = useContext(MyContext);

  return (
    <div>
      <p>
        Значение контекста по умолчанию: <code>{String(age)}</code>
      </p>
      <p>Возраст пока не передан.</p>
    </div>
  );
}
