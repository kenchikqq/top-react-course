import { useMemo, useState } from 'react';
import ClickableText from '../ClickableText';

function triple(num: number) {
  console.log('triple', num);
  return num * 3;
}

export default function SupremeHooksUseMemo() {
  const [text, setText] = useState('react');
  const [num, setNum] = useState(0);
  const result = useMemo(() => triple(num), [num]);

  return (
    <>
      <ClickableText onClick={() => setText(text + '!')}>{text}</ClickableText>
      <ClickableText onClick={() => setNum(num + 1)}>{result}</ClickableText>
      <small>
        Нажмите на текст или число. В консоли видно, что triple вызывается
        только при изменении числа.
      </small>
    </>
  );
}
