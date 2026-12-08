import { useState } from 'react';

const initialNotes = [
  { id: '1', prop1: 'value11', prop2: 'value12', prop3: 'value13' },
  { id: '2', prop1: 'value21', prop2: 'value22', prop3: 'value23' },
  { id: '3', prop1: 'value31', prop2: 'value32', prop3: 'value33' },
];

const PrimeDataObjectsArrayOperations = () => {
  const [notes, setNotes] = useState(initialNotes);
  const [selected, setSelected] = useState<string | null>(null);
  const [values, setValues] = useState({ prop1: '', prop2: '', prop3: '' });

  function selectNote(note: (typeof initialNotes)[number]) {
    setSelected(note.id);
    setValues({ prop1: note.prop1, prop2: note.prop2, prop3: note.prop3 });
  }

  function deleteNote(id: string) {
    setNotes(notes.filter((note) => note.id !== id));
    if (selected === id) setSelected(null);
  }

  function saveNote() {
    setNotes(
      notes.map((note) =>
        note.id === selected ? { ...note, ...values } : note,
      ),
    );
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  return (
    <div>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.prop1} {note.prop2} {note.prop3}
            <button onClick={() => selectNote(note)}>Изменить</button>
            <button onClick={() => deleteNote(note.id)}>Удалить</button>
          </li>
        ))}
      </ul>
      <input
        placeholder="Значение 1"
        name="prop1"
        value={values.prop1}
        onChange={handleChange}
      />
      <input
        placeholder="Значение 2"
        name="prop2"
        value={values.prop2}
        onChange={handleChange}
      />
      <input
        placeholder="Значение 3"
        name="prop3"
        value={values.prop3}
        onChange={handleChange}
      />
      <button disabled={selected === null} onClick={saveNote}>
        Сохранить
      </button>
    </div>
  );
};

export default PrimeDataObjectsArrayOperations;
