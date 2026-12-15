import { useState, useTransition } from 'react';
import ProductList from '../ProductList';

export default function SupremeHooksUseTransition() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [isPending, startTransition] = useTransition();

  function search(value: string) {
    setQuery(value);
    startTransition(() => setFilter(value));
  }

  return (
    <>
      <label>
        Поиск товара{' '}
        <input
          type="search"
          value={query}
          placeholder="Например, книга"
          onChange={(event) => search(event.target.value)}
        />
      </label>
      {isPending && <span role="status">Обновление…</span>}
      <ProductList query={filter} />
    </>
  );
}
