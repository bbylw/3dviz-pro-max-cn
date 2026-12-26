type MarkProps = {
  className?: string;
  title?: string;
};

export default function Mark({ className = "", title = "3Dviz Pro Max" }: MarkProps) {
  return (
    <svg
      className={`mark ${className}`.trim()}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      fill="none"
    >
      <path d="M32 7 57 21 32 35 7 21Z" fill="currentColor" />
      <path d="M7 21 32 35v22L7 43Z" fill="currentColor" opacity="0.45" />
      <path d="M57 21 32 35v22l25-14Z" fill="var(--accent)" />
    </svg>
  );
}
