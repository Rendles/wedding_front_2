type HeartProps = {
  className?: string;
  filled?: boolean;
  strokeWidth?: number;
};

export function Heart({ className, filled = false, strokeWidth = 1.5 }: HeartProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    >
      <path d="M12 20.5s-7.2-4.4-7.2-10A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.2 3.3c0 5.6-7.2 10-7.2 10Z" />
    </svg>
  );
}
