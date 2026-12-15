import { useLocation } from 'react-router';
export default function LinkToLesson() {
  const { pathname } = useLocation();
  return (
    <a
      href={
        'https://code.mu/ru/javascript/framework/react/book' +
        pathname.replace(/\/$/, '') +
        '/'
      }
      target="_blank"
      rel="noreferrer"
    >
      Условие на code.mu ↗
    </a>
  );
}
