import { useState } from 'react';
import { users as initUsers } from '../users';
type UserProps = (typeof initUsers)[number] & {
  banned: boolean;
  toggleBan: (id: number) => void;
};
function User({ id, name, surn, age, banned, toggleBan }: UserProps) {
  return (
    <p>
      №{id} {name} {surn}, {age} лет {banned && ' · Заблокирован'}{' '}
      <button onClick={() => toggleBan(id)}>
        {banned ? 'Разбанить' : 'Забанить'}
      </button>
    </p>
  );
}
export default function PrimeComponentsChangingParentState() {
  const [users, setUsers] = useState(() =>
    initUsers.map((user) => ({ ...user, banned: false })),
  );
  function toggleBan(id: number) {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, banned: !user.banned } : user,
      ),
    );
  }
  return (
    <>
      {users.map((user) => (
        <User key={user.id} {...user} toggleBan={toggleBan} />
      ))}
    </>
  );
}
