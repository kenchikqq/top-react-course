import { useState } from 'react';
import { nanoid } from 'nanoid';
import uuid from 'react-uuid';
export default function PrimeIdGeneration() {
  const [values, setValues] = useState(() => [nanoid(), uuid()]);
  return (
    <div>
      <p>
        nanoid: <code>{values[0]}</code>
      </p>
      <p>
        react-uuid: <code>{values[1]}</code>
      </p>
      <button onClick={() => setValues([nanoid(), uuid()])}>
        Сгенерировать ещё
      </button>
    </div>
  );
}
