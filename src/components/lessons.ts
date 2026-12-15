import { paths } from '../consts';

export const lessons = paths
  .filter(({ number }) => number <= 96 || (number >= 201 && number <= 206))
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
