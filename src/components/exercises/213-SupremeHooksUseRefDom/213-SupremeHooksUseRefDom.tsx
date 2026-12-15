import { useRef } from 'react';

export default function SupremeHooksUseRefDom() {
  const inputRef = useRef<HTMLInputElement>(null);

  function clearAndFocus() {
    const input = inputRef.current;
    if (!input) return;

    input.value = '';
    input.focus();
  }

  return (
    <div>
      <input ref={inputRef} aria-label="Текст" placeholder="Введите текст" />
      <button onClick={clearAndFocus}>Очистить и поставить курсор</button>
    </div>
  );
}
