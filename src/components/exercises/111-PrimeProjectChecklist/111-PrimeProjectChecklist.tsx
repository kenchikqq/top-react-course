import { useState } from 'react';
import { nanoid } from 'nanoid';
import { useSavedList } from '../useSavedList';
import styles from './Checklist.module.scss';

export default function PrimeProjectChecklist() {
  const [tasks, setTasks, saved] = useSavedList('top-react-course:checklist');
  const [text, setText] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  function addTask() {
    if (!text.trim()) return;
    setTasks([...tasks, { id: nanoid(), text: text.trim(), done: false }]);
    setText('');
  }

  function saveTask() {
    if (!draft.trim()) return;
    setTasks(
      tasks.map((task) =>
        task.id === editId ? { ...task, text: draft.trim() } : task,
      ),
    );
    setEditId(null);
  }

  function toggle(id: string) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  return (
    <div className={styles.checklist}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          addTask();
        }}
      >
        <input
          aria-label="Новое дело"
          placeholder="Что нужно сделать?"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button disabled={!text.trim()}>Добавить</button>
      </form>
      {!saved && <p role="alert">Не удалось сохранить список в браузере.</p>}
      <p role="status">
        {tasks.length
          ? 'Выполнено: ' +
            tasks.filter((task) => task.done).length +
            ' из ' +
            tasks.length
          : 'Пока нет дел'}
      </p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.id === editId ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  saveTask();
                }}
              >
                <input
                  autoFocus
                  aria-label="Текст дела"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') setEditId(null);
                  }}
                />
                <button disabled={!draft.trim()}>Сохранить</button>
                <button
                  type="button"
                  className="plain"
                  onClick={() => setEditId(null)}
                >
                  Отмена
                </button>
              </form>
            ) : (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done ?? false}
                    onChange={() => toggle(task.id)}
                  />
                  {task.done ? <s>{task.text}</s> : task.text}
                </label>
                <button
                  className="plain"
                  onClick={() => {
                    setEditId(task.id);
                    setDraft(task.text);
                  }}
                >
                  Изменить
                </button>
                <button
                  className={styles.remove}
                  onClick={() =>
                    setTasks(tasks.filter((item) => item.id !== task.id))
                  }
                >
                  Удалить
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
