import { useState } from 'react';

export default function PrimeStatesUsing() {
  const [name] = useState('Иван');
  const [surname] = useState('Орлов');
  const [age] = useState(21);
  return (
    <p>
      {name} {surname}, {age} год
    </p>
  );
}
