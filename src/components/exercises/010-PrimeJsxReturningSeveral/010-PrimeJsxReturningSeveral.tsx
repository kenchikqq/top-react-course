export default function PrimeJsxReturningSeveral() {
  const first = (
    <ul>
      <li>text1</li>
      <li>text2</li>
      <li>text3</li>
    </ul>
  );
  const second = (
    <ul>
      <li>text1</li>
      <li>text2</li>
      <li>text3</li>
    </ul>
  );
  return (
    <>
      <h3>С общим div</h3>
      <div>
        {first}
        {second}
      </div>
      <h3>С фрагментом</h3>
      <>
        {first}
        {second}
      </>
    </>
  );
}
