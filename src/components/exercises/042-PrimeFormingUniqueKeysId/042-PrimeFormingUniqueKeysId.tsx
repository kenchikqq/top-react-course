import { users } from '../users';
export default function PrimeFormingUniqueKeysId() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} {user.surn}, {user.age} лет
        </li>
      ))}
    </ul>
  );
}
