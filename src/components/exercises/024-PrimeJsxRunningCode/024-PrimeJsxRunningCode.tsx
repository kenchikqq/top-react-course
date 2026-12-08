export default function PrimeJsxRunningCode() {
  const num1 = 3,
    num2 = 2;
  const name = 'john',
    surname = 'smit';
  const num = 4;
  return (
    <>
      <div>result: {num1 ** num2}</div>
      <div>result: {name + ' ' + surname}</div>
      <div>result: {Math.sqrt(num)}</div>
    </>
  );
}
