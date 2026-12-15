import { useRef, useState } from 'react';
import { nanoid } from 'nanoid';
import { useSavedList } from '../useSavedList';
import styles from './Notepad.module.scss';

export default function PrimeProjectNotepad() {
  const [notes, setNotes, saved] = useSavedList('top-react-course:notepad');
  const [selectedId, setSelectedId] = useState<string | null>(
    () => notes[0]?.id ?? null,
  );
  const [query, setQuery] = useState('');
  const editor = useRef<HTMLTextAreaElement>(null);
  const selected = notes.find((note) => note.id === selectedId);
  const matches = notes.filter((note) =>
    note.text.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function edit(text: string) {
    if (selected) {
      setNotes(
        notes.map((note) =>
          note.id === selected.id ? { ...note, text } : note,
        ),
      );
    } else if (text) {
      const note = { id: nanoid(), text };
      setNotes([note, ...notes]);
      setSelectedId(note.id);
      setQuery('');
    }
  }

  function remove() {
    if (!selected) return;
    const remaining = notes.filter((note) => note.id !== selected.id);
    setNotes(remaining);
    setSelectedId(matches.find((note) => note.id !== selected.id)?.id ?? null);
  }

  return (
    <div className={styles.notepad}>
      <div className={styles.menu}>
        <button
          onClick={() => {
            setSelectedId(null);
            setQuery('');
            editor.current?.focus();
          }}
        >
          + Новая запись
        </button>
        <input
          type="search"
          aria-label="Поиск записей"
          placeholder="Поиск записей"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <ul aria-label="Записи">
          {matches.map((note) => (
            <li key={note.id}>
              <button
                aria-pressed={selectedId === note.id}
                onClick={() => setSelectedId(note.id)}
              >
                {note.text.trim().split('\n')[0] || 'Без названия'}
              </button>
            </li>
          ))}
        </ul>
        {!matches.length && (
          <small>{query ? 'Ничего не найдено' : 'Записей пока нет'}</small>
        )}
      </div>
      <div className={styles.editor}>
        <textarea
          ref={editor}
          aria-label="Текст записи"
          placeholder="Начните писать. Первая строка станет заголовком."
          value={selected?.text ?? ''}
          onChange={(event) => edit(event.target.value)}
        />
        <div>
          <small role="status">
            {saved
              ? 'Автосохранение в этом браузере'
              : 'Не удалось сохранить записи в браузере'}
          </small>
          {selected && <button onClick={remove}>Удалить</button>}
        </div>
      </div>
    </div>
  );
}
