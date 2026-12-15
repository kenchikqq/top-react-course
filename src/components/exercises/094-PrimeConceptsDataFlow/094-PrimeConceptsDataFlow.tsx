export default function PrimeConceptsDataFlow() {
  return (
    <>
      <p>
        <code>Products</code> хранит список товаров. Для каждого товара он
        передаёт в <code>Product</code> его данные и функцию{' '}
        <code>changeField</code>. Затем <code>Product</code> передаёт в каждую
        ячейку <code>ProductField</code> значение поля, его название, ID товара
        и эту же функцию.
      </p>
      <p>
        Например, я меняю цену с 200 на 250. Ячейка вызывает{' '}
        <code>changeField</code>, а <code>Products</code> обновляет цену в
        массиве. После этого новая цена проходит через <code>Product</code>{' '}
        обратно в ячейку.
      </p>
      <p>
        Данные идут от родителя к дочерним компонентам. Сообщить об изменении
        можно через функцию, которую передал родитель.
      </p>
    </>
  );
}
