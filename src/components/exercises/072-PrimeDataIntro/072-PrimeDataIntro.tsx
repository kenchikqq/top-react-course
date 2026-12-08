export default function PrimeDataIntro() {
  return (
    <>
      <h3>Обычный массив</h3>
      <p>
        Чтобы добавить элемент, копирую массив и дописываю значение в конец:{' '}
        <code>setItems([...items, value])</code>.
      </p>
      <p>
        Для замены прохожу по массиву через <code>map</code>. На нужном месте
        возвращаю новое значение, остальные оставляю как есть.
      </p>
      <p>
        Для удаления по индексу оставляю все остальные элементы:{' '}
        <code>setItems(items.filter((_, i) =&gt; i !== index))</code>.
      </p>
      <h3>Массив объектов</h3>
      <p>
        Новый объект добавляю так же: <code>setUsers([...users, newUser])</code>
        .
      </p>
      <p>
        В <code>map</code> нахожу пользователя по id и возвращаю копию с
        изменённым полем: <code>{'{ ...user, name: newName }'}</code>.
      </p>
      <p>
        Чтобы удалить пользователя, отбираю тех, у кого другой id:{' '}
        <code>setUsers(users.filter(user =&gt; user.id !== id))</code>.
      </p>
    </>
  );
}
