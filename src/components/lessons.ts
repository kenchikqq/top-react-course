import { paths } from '../consts';

export const lessons = paths
  .filter(
    ({ path }) =>
      (path.startsWith('/prime/') && !path.startsWith('/prime/styling/')) ||
      path.startsWith('/supreme/hooks/'),
  )
  .map((lesson) =>
    lesson.number < 201
      ? lesson
      : {
          ...lesson,
          path: lesson.path.replace(/\/$/, ''),
          number: lesson.number - 200,
          chapter: 'Продвинутый курс · Хуки',
        },
  );
