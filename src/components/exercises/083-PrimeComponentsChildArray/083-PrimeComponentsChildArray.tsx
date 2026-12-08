import { users } from '../users';
export function User({
  name,
  surn,
  age,
}: {
  name: string;
  surn: string;
  age: number;
}) {
  return (
    <tr>
      <td>{name}</td>
      <td>{surn}</td>
      <td>{age}</td>
    </tr>
  );
}
export default function PrimeComponentsChildArray() {
  const [first, second, third] = users;
  return (
    <table>
      <tbody>
        <User {...first} />
        <User {...second} />
        <User {...third} />
      </tbody>
    </table>
  );
}
