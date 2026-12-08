export default function PrimeJsxVariablesArrays() {
  const arr = [1, 2, 3, 4, 5];
  return (
    <ul>
      {arr.map((num) => (
        <li key={num}>{num}</li>
      ))}
    </ul>
  );
}
