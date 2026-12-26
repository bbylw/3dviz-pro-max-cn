type MarkProps = {
  className?: string;
  title?: string;
};

const FACES = ["front", "back", "right", "left", "top", "bottom"] as const;

export default function Mark({ className = "", title = "3Dviz Pro Max" }: MarkProps) {
  return (
    <span className={`mark-cube ${className}`.trim()} role="img" aria-label={title}>
      <span className="mark-cube__turn" aria-hidden="true">
        <span className="mark-cube__box">
          {FACES.map((face) => (
            <span key={face} className={`mark-cube__face mark-cube__face--${face}`} />
          ))}
          <span className="mark-cube__dot" />
        </span>
      </span>
    </span>
  );
}
