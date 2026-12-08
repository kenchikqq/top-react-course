export default function PrimeConditionsInverting() {
  const isAuth = false;
  return <div>{!isAuth && <p>пожалуйста, авторизуйтесь</p>}</div>;
}
