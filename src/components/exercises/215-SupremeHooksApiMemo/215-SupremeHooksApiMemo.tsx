import { memo, useState } from 'react';

const Text = memo(function Text() {
  console.log('text render');
  return <p>long text</p>;
});

export default function SupremeHooksApiMemo() {
  const [name, setName] = useState('');
  return (
    <>
      <label>
        Имя{' '}
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <Text />
      <small>
        При вводе имени сообщение «text render» в консоли не повторяется.
      </small>
    </>
  );
}
