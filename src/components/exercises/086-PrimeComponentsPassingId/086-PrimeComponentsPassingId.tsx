import { useState } from 'react';
import { users as initUsers } from '../users';
function User({ id, name, surn, age }: (typeof initUsers)[number]) {
  return (
    <div>
      <p>ID: {id}</p>
      <p>
        {name} {surn}, {age} лет
      </p>
    </div>
  );
}
export default function PrimeComponentsPassingId() {
  const [users] = useState(initUsers);
  return (
    <>
      {users.map((user) => (
        <User key={user.id} {...user} />
      ))}
    </>
  );
}
