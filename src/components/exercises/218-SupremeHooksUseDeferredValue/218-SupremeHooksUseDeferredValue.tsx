import { useDeferredValue, useState } from 'react';
import ProductList from '../ProductList';

export default function SupremeHooksUseDeferredValue() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  return (
    <>
      <label>
        Поиск товара{' '}
        <input
          type="search"
          value={query}
          placeholder="Например, ручка"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div
        aria-busy={query !== deferredQuery}
        style={{ opacity: query === deferredQuery ? 1 : 0.6 }}
      >
        <ProductList query={deferredQuery} />
      </div>
    </>
  );
}
