import { memo } from 'react';

const names = [
  'Книга',
  'Тетрадь',
  'Альбом',
  'Ручка',
  'Линейка',
  'Папка',
  'Карандаш',
  'Пенал',
];
const products = Array.from(
  { length: 1000 },
  (_, i) => names[i % names.length] + ' № ' + (i + 1),
);

const ProductList = memo(function ProductList({ query }: { query: string }) {
  const term = query.trim().toLowerCase();
  const result = products.filter((product) =>
    product.toLowerCase().includes(term),
  );
  return (
    <>
      <p>Найдено: {result.length}</p>
      <ul style={{ maxHeight: 320, overflowY: 'auto' }}>
        {result.map((product) => (
          <li key={product}>{product}</li>
        ))}
      </ul>
    </>
  );
});
export default ProductList;
