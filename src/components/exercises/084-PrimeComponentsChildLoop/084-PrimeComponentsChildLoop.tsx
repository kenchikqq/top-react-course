import { users } from '../users';
import { User } from '../083-PrimeComponentsChildArray/083-PrimeComponentsChildArray';
export default function PrimeComponentsChildLoop() {
  return (
    <table>
      <tbody>
        {users.map((user) => (
          <User key={user.id} {...user} />
        ))}
      </tbody>
    </table>
  );
}
