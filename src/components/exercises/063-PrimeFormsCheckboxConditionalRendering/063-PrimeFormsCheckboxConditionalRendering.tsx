import { useState } from 'react';

export default function PrimeFormsCheckboxConditionalRendering() {
  const [adult, setAdult] = useState(false);
  const [visible, setVisible] = useState(false);
  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={adult}
          onChange={(e) => setAdult(e.target.checked)}
        />
        Мне уже есть 18 лет
      </label>
      {adult ? (
        <div>
          <h2>Ура, вам уже есть 18</h2>
          <p>здесь расположен контент только для взрослых</p>
        </div>
      ) : (
        <div>
          <p>увы, вам еще нет 18 лет:(</p>
        </div>
      )}
      <label>
        <input
          type="checkbox"
          checked={visible}
          onChange={(e) => setVisible(e.target.checked)}
        />
        Показать абзац
      </label>
      {visible && <p>Теперь этот абзац видно.</p>}
    </>
  );
}
