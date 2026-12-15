import { useState } from 'react';
import { MyContext } from '../208-SupremeHooksContext/MyContext.js';
import Parent from '../209-SupremeHooksUseContext/Parent';

export default function App() {
  const [age, setAge] = useState(50);

  return (
    <MyContext.Provider value={age}>
      <Parent />
      <button onClick={() => setAge((current) => current - 2)}>
        Уменьшить возраст на 2
      </button>
    </MyContext.Provider>
  );
}
