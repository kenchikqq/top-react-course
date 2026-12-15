import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { Resizable } from 'react-resizable';
import Container from '../Container/Container';
import LinkToLesson from '../LinkToLesson';
import PathsList from '../PathsList';
import VerticalLinks from '../VerticalLinks/VerticalLinks';
import ResizeHandler from '../ResizeHandler/ResizeHandler';
import { lessons } from '../lessons';
import styles from './PageLayout.module.scss';

export default function PageLayout() {
  const [width, setWidth] = useState(312);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const index = lessons.findIndex(
    (lesson) => lesson.path === pathname.replace(/\/$/, ''),
  );
  const current = lessons[index];
  if (!current) return <Navigate to="/prime/jsx/intro" replace />;
  const previous = lessons[index - 1],
    next = lessons[index + 1];
  return (
    <div className={styles.layout}>
      <Resizable
        axis="x"
        width={width}
        height={0}
        minConstraints={[220, 0]}
        maxConstraints={[440, 0]}
        resizeHandles={['e']}
        handle={<ResizeHandler />}
        onResize={(_, { size }) => setWidth(size.width)}
      >
        <aside className={styles.sidebar} style={{ width }}>
          <div className={styles.brand}>
            <img src="./book.svg" width="38" height="38" alt="" />
            <div>
              <strong>Тетрадь по React</strong>
              <small>Заданий: {lessons.length}</small>
            </div>
          </div>
          <VerticalLinks />
        </aside>
      </Resizable>
      <div className={styles.workspace} key={current.path}>
        <Container className={styles.page}>
          <header>
            <label className={styles.mobile}>
              Тетрадь по React
              <select
                value={pathname}
                onChange={(event) => navigate(event.target.value)}
              >
                {lessons.map((item) => (
                  <option key={item.path} value={item.path}>
                    {item.path.startsWith('/supreme/') && 'Хуки · '}
                    {item.number}. {item.title}
                  </option>
                ))}
              </select>
            </label>
            <div className={styles.bar}>
              <span>{current.chapter}</span>
              <LinkToLesson />
            </div>
            <h1>
              <span>№ {current.number}</span> {current.title}
            </h1>
          </header>
          <main>
            <PathsList />
          </main>
          <nav className={styles.steps} aria-label="Переход между уроками">
            {previous && <Link to={previous.path}>← Назад</Link>}
            {next && (
              <Link className={styles.next} to={next.path}>
                Далее →
              </Link>
            )}
            {!next && (
              <Link className={styles.next} to="/prime/jsx/intro">
                В начало ↑
              </Link>
            )}
          </nav>
        </Container>
      </div>
    </div>
  );
}
