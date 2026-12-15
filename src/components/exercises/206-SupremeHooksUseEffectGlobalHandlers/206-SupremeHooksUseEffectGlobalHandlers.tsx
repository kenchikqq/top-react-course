import { useState } from 'react';
import { useEffect, useRef } from 'react';
const colors = ['#d9f3e8', '#ffe6c4', '#dbe9ff', '#f0ddfa'];

export default function SupremeHooksUseEffectGlobalHandlers() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      setIndex((i) => (i + 1) % colors.length);
      if (event.target !== link.current) setOpen(false);
    }
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);
  return (
    <>
      <div
        style={{
          backgroundColor: colors[index],
          padding: 20,
          borderRadius: 10,
        }}
      >
        Нажмите в любом месте страницы, чтобы сменить цвет этого блока.
      </div>
      <p>
        <a
          href="#message"
          ref={link}
          aria-expanded={open}
          aria-controls="message"
          onClick={(event) => {
            event.preventDefault();
            setOpen(!open);
          }}
        >
          {open ? 'Скрыть блок' : 'Показать блок'}
        </a>
      </p>
      <div id="message" hidden={!open}>
        Блок открыт. Следующий клик в окне его скроет.
      </div>
    </>
  );
}
