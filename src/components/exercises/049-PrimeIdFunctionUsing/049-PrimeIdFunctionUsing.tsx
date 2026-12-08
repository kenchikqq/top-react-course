import { id } from '../id';
const users = [
  { id: id(), name: 'Илья' },
  { id: id(), name: 'Олег' },
  { id: id(), name: 'Аня' },
];
export default function PrimeIdFunctionUsing() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} — <code>{user.id}</code>
        </li>
      ))}
    </ul>
  );
}
