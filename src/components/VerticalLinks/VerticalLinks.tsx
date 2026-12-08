import { Fragment, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { lessons } from '../lessons';
import styles from './VerticalLinks.module.scss';
export default function VerticalLinks() {
  const [query, setQuery] = useState('');
  const list = useRef<HTMLUListElement>(null);
  const { pathname } = useLocation();
  const found = lessons.filter((item) =>
    (item.number + ' ' + item.title + ' ' + item.chapter)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)');
    function showCurrent() {
      if (!desktop.matches || !list.current) return;
      if (pathname === lessons[0]?.path || query) {
        list.current.scrollTop = 0;
      } else {
        list.current
          .querySelector('[aria-current="page"]')
          ?.scrollIntoView({ block: 'nearest' });
      }
    }
    showCurrent();
    desktop.addEventListener('change', showCurrent);
    return () => desktop.removeEventListener('change', showCurrent);
  }, [pathname, query]);
  return (
    <nav className={styles.nav} aria-label="Уроки">
      <input
        type="search"
        aria-label="Поиск урока"
        placeholder="Номер или тема урока"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul ref={list}>
        {found.length === 0 && <li>Урок не найден</li>}
        {found.map(({ path, title, chapter, number }, i) => (
          <Fragment key={path}>
            {chapter !== found[i - 1]?.chapter && (
              <li className={styles.chapter}>{chapter}</li>
            )}
            <li>
              <NavLink to={path} onClick={() => setQuery('')}>
                <span>{number}</span>
                {title}
              </NavLink>
            </li>
          </Fragment>
        ))}
      </ul>
    </nav>
  );
}
