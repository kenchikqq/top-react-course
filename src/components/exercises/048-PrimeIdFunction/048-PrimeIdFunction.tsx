import { useState } from 'react';
import { id } from '../id';
import { id as uuid } from '../uuid';
export default function PrimeIdFunction() {
  const [first] = useState(id);
  const [second] = useState(uuid);
  return (
    <>
      <p>
        id() с nanoid: <code>{first}</code>
      </p>
      <p>
        id() с react-uuid: <code>{second}</code>
      </p>
    </>
  );
}
