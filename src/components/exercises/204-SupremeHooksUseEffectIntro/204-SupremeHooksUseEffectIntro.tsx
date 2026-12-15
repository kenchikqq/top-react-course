import { useEffect } from 'react';
const title = 'Хук useEffect · Тетрадь по React';
export default function SupremeHooksUseEffectIntro() {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, []);
  return (
    <p>
      Заголовок вкладки изменился на «{title}». При переходе к другому заданию
      вернётся прежний заголовок.
    </p>
  );
}
