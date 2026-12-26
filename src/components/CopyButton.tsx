import { useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
};

export default function CopyButton({
  value,
  label = "复制",
  copiedLabel = "已复制",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      className={`copy-button ${copied ? "is-copied" : ""} ${className}`.trim()}
      onClick={copy}
      aria-live="polite"
    >
      <span className="copy-button__icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <rect x="5.2" y="5.2" width="8.2" height="8.2" rx="1.2" />
          <path d="M10.8 5.2V4a1.2 1.2 0 0 0-1.2-1.2H4A1.2 1.2 0 0 0 2.8 4v5.6A1.2 1.2 0 0 0 4 10.8h1.2" />
        </svg>
      </span>
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
