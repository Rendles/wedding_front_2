type Props = { className?: string };

export function TelegramIcon({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M21.9 3.4 2.8 10.8c-1 .4-1 1.8 0 2.2l4.7 1.6 1.8 5.8c.3.9 1.4 1.1 2 .4l2.7-2.8 4.7 3.5c.8.6 2 .2 2.3-.8l3.3-14.5c.3-1.3-.9-2.4-2.4-1.8Zm-3.2 3.9-8 7.2c-.3.3-.5.6-.6 1l-.4 1.5c0 .2-.3.2-.4 0l-.9-3 10-6.9c.2-.2.5.1.3.2Z" />
    </svg>
  );
}
