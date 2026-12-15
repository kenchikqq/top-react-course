import { useEffect, useState } from 'react';

type Item = { id: string; text: string; done?: boolean };

function readList(key: string): Item[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(data)) {
      return data.filter(
        (item) => typeof item?.id === 'string' && typeof item.text === 'string',
      );
    }
  } catch {
    return [];
  }
  return [];
}

export function useSavedList(key: string) {
  const [items, setItems] = useState(() => readList(key));
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [items, key]);

  return [items, setItems, saved] as const;
}
