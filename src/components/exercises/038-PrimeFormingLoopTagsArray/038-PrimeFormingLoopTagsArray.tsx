export default function PrimeFormingLoopTagsArray() {
  const items = [];
  for (let i = 1; i <= 5; i++) {
    items.push(<li key={i}>{i}</li>);
  }
  return <ul>{items}</ul>;
}
