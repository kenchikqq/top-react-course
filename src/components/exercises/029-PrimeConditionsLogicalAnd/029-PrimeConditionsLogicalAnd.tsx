export default function PrimeConditionsLogicalAnd() {
  const isAuth = true;
  return <div>{isAuth && <p>вы авторизованы</p>}</div>;
}
