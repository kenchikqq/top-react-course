import { useState } from 'react';
import { users as initialUsers } from '../users';
type Field = 'name' | 'surn' | 'age';
type Change = (id: number, field: Field, value: string) => void;
const initUsers = initialUsers.map((user) => ({
  ...user,
  age: String(user.age),
}));
type Data = (typeof initUsers)[number];

type Props = {
  user: Data;
  editing: boolean;
  edit: Change;
  toggle: (id: number) => void;
};

function User({ user, editing, edit, toggle }: Props) {
  return (
    <p>
      {editing ? (
        <input
          aria-label="name"
          type="text"
          value={user.name}
          onChange={(e) => edit(user.id, 'name', e.target.value)}
        />
      ) : (
        <span>{user.name}</span>
      )}{' '}
      {editing ? (
        <input
          aria-label="surn"
          type="text"
          value={user.surn}
          onChange={(e) => edit(user.id, 'surn', e.target.value)}
        />
      ) : (
        <span>{user.surn}</span>
      )}{' '}
      {editing ? (
        <input
          aria-label="age"
          type="number"
          value={user.age}
          onChange={(e) => edit(user.id, 'age', e.target.value)}
        />
      ) : (
        <span>{user.age}</span>
      )}
      <button onClick={() => toggle(user.id)}>
        {editing ? 'Сохранить' : 'Изменить'}
      </button>
    </p>
  );
}
export default function PrimeComponentsEditingParentState() {
  const [users, setUsers] = useState(initUsers);
  const [editing, setEditing] = useState<number[]>([]);
  function toggle(id: number) {
    setEditing(
      editing.includes(id)
        ? editing.filter((item) => item !== id)
        : [...editing, id],
    );
  }
  function edit(id: number, field: Field, value: string) {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, [field]: value } : user,
      ),
    );
  }
  return (
    <div>
      {users.map((user) => (
        <User
          key={user.id}
          user={user}
          editing={editing.includes(user.id)}
          edit={edit}
          toggle={toggle}
        />
      ))}
    </div>
  );
}
