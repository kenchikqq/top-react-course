import { useState } from 'react';

export default function PrimeStatesReactivity() {
  const [name, setName] = useState('Иван');
  const [surname, setSurname] = useState('Орлов');
  return (
    <div>
      <p>
        {name} {surname}
      </p>
      <button onClick={() => setName(name === 'Иван' ? 'Илья' : 'Иван')}>
        Изменить имя
      </button>
      <button
        onClick={() => setSurname(surname === 'Орлов' ? 'Котов' : 'Орлов')}
      >
        Изменить фамилию
      </button>
    </div>
  );
}
