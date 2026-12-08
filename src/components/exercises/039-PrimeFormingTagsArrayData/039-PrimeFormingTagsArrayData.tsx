export default function PrimeFormingTagsArrayData() {
  const arr = ['a', 'b', 'c', 'd', 'e'];
  const items = [];
  for (const letter of arr) {
    items.push(<li key={letter}>{letter}</li>);
  }
  return <ul>{items}</ul>;
}
