export default function PrimeConditionsReturn() {
  const isAdmin = true;
  if (!isAdmin) return null;
  return (
    <div>
      <p>Панель администратора</p>
      <p>Список пользователей</p>
    </div>
  );
}
