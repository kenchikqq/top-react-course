import { useState } from 'react';
import { users as initialUsers } from '../users';
type Field = 'name' | 'surn' | 'age';
type Change = (id: number, field: Field, value: string) => void;
const initUsers = initialUsers.map((user) => ({
  ...user,
  age: String(user.age),
}));
type Data = (typeof initUsers)[number];
type Props = { user: Data; edit: Change };
function UserField({ user, field, edit }: Props & { field: Field }) {
  const [editing, setEditing] = useState(false);
  return (
    <td>
      {editing ? (
        <input
          aria-label={field}
          type={field === 'age' ? 'number' : 'text'}
          autoFocus
          value={user[field]}
          onChange={(e) => edit(user.id, field, e.target.value)}
          onBlur={() => setEditing(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur();
          }}
        />
      ) : (
        <button className="plain" onClick={() => setEditing(true)}>
          {user[field] || 'Изменить'}
        </button>
      )}
    </td>
  );
}
function User({ user, edit }: Props) {
  return (
    <tr>
      <UserField user={user} edit={edit} field="name" />
      <UserField user={user} edit={edit} field="surn" />
      <UserField user={user} edit={edit} field="age" />
    </tr>
  );
}
export default function PrimeComponentsModesViaStates() {
  const [users, setUsers] = useState(initUsers);
  function edit(id: number, field: Field, value: string) {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, [field]: value } : user,
      ),
    );
  }
  return (
    <>
      <p>Нажмите на ячейку, чтобы изменить её значение.</p>
      <table>
        <thead>
          <tr>
            <th>Имя</th>
            <th>Фамилия</th>
            <th>Возраст</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <User key={user.id} user={user} edit={edit} />
          ))}
        </tbody>
      </table>
    </>
  );
}
