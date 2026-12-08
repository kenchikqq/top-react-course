import { useState } from 'react';

export default function PrimeStatesCounter() {
  const [age, setAge] = useState(20);
  return (
    <div>
      <p>Возраст: {age}</p>
      <button onClick={() => setAge(age + 1)}>+1</button>
      <button disabled={age === 0} onClick={() => setAge(age - 1)}>
        −1
      </button>
    </div>
  );
}
