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
function UserField({
  user,
  field,
  editing,
  edit,
}: Omit<Props, 'toggle'> & { field: Field }) {
  return editing ? (
    <input
      aria-label={field}
      type={field === 'age' ? 'number' : 'text'}
      value={user[field]}
      onChange={(e) => edit(user.id, field, e.target.value)}
    />
  ) : (
    <span>{user[field]}</span>
  );
}
function User({ user, editing, edit, toggle }: Props) {
  return (
    <p>
      <UserField field="name" user={user} editing={editing} edit={edit} />{' '}
      <UserField field="surn" user={user} editing={editing} edit={edit} />{' '}
      <UserField field="age" user={user} editing={editing} edit={edit} />
      <button onClick={() => toggle(user.id)}>
        {editing ? 'Сохранить' : 'Изменить'}
      </button>
    </p>
  );
}
export default function PrimeComponentsEditingGrandparentState() {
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
