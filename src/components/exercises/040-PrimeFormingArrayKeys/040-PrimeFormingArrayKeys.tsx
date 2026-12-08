export default function PrimeFormingArrayKeys() {
  const arr = ['a', 'b', 'c', 'd', 'e'];
  return (
    <ul>
      {arr.map((letter, index) => (
        <li key={index}>{letter}</li>
      ))}
    </ul>
  );
}
