import { useContext } from 'react';
import { MyContext } from '../208-SupremeHooksContext/MyContext.js';

function Grandson() {
  const age = useContext(MyContext);
  return <p>Возраст внука: {age === null ? '—' : age / 2}</p>;
}

function Daughter() {
  const age = useContext(MyContext);

  return (
    <div>
      <p>Возраст дочери: {age ?? '—'}</p>
      <Grandson />
    </div>
  );
}

export default function Parent() {
  return <Daughter />;
}
