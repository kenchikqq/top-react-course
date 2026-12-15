type Props = { children: string | number; onClick: () => void };

export default function ClickableText({ children, onClick }: Props) {
  return (
    <p
      role="button"
      tabIndex={0}
      style={{
        cursor: 'pointer',
        width: 'fit-content',
        color: 'var(--green)',
        textDecoration: 'underline dotted',
        textUnderlineOffset: 4,
      }}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      }}
    >
      {children}
    </p>
  );
}
