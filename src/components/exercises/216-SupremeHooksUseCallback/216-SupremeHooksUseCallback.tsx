import { memo, useCallback, useState } from 'react';
import ClickableText from '../ClickableText';

type ProductsProps = {
  products: string[];
  addProduct: () => void;
};

const Products = memo(function Products({
  products,
  addProduct,
}: ProductsProps) {
  console.log('products render');
  return (
    <div>
      <ul>
        {products.map((product) => (
          <li key={product}>{product}</li>
        ))}
      </ul>
      <button onClick={addProduct}>Добавить продукт</button>
    </div>
  );
});

export default function SupremeHooksUseCallback() {
  const [text, setText] = useState('text');
  const [products, setProducts] = useState(['Продукт 1', 'Продукт 2']);
  const addProduct = useCallback(() => {
    setProducts((items) => [...items, 'Продукт ' + (items.length + 1)]);
  }, []);

  return (
    <>
      <ClickableText onClick={() => setText(text + '!')}>{text}</ClickableText>
      <Products products={products} addProduct={addProduct} />
      <small>Сравните в консоли клик по тексту и добавление продукта.</small>
    </>
  );
}
