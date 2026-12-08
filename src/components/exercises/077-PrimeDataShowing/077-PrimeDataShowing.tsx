import { useState } from 'react';

const PrimeDataShowing = () => {
  const [products, setProducts] = useState([
    {
      id: '1',
      name: 'Товар 1',
      desc: 'Полное описание первого товара',
      show: false,
    },
    {
      id: '2',
      name: 'Товар 2',
      desc: 'Полное описание второго товара',
      show: false,
    },
    {
      id: '3',
      name: 'Товар 3',
      desc: 'Полное описание третьего товара',
      show: false,
    },
  ]);

  function toggleDescription(id: string) {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, show: !product.show } : product,
      ),
    );
  }

  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>
          {product.name} {product.show && <i>{product.desc}</i>}
          <button onClick={() => toggleDescription(product.id)}>
            {product.show ? 'Скрыть' : 'Показать'} описание
          </button>
        </p>
      ))}
    </div>
  );
};

export default PrimeDataShowing;
