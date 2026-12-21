export function PhotoSlot({
  label,
  note,
  aspect = "aspect-[4/5]",
  className = "",
  tone = "dark",
}: {
  label: string;
  note?: string;
  aspect?: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div
      className={`photo-slot ${aspect} ${className}`.trim()}
      style={light ? { background: "linear-gradient(160deg,#e7e1d7 0%,#d9d1c3 100%)", borderColor: "#cec4b2" } : undefined}
      role="img"
      aria-label={`Espaço para fotografia: ${label}`}
    >
      <div className="photo-slot-inner">
        <div
          className="photo-slot-icon"
          style={light ? { borderColor: "#b8aa95", color: "#8a6a3a" } : undefined}
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 7h3l1.2-2h7.6L17 7h3v12H4z" />
            <circle cx="12" cy="13" r="3.2" />
          </svg>
        </div>
        <span className="photo-slot-label" style={light ? { color: "#6a6258" } : undefined}>
          {label}
        </span>
        {note ? (
          <span className="photo-slot-note" style={light ? { color: "#7a7268" } : undefined}>
            {note}
          </span>
        ) : null}
      </div>
    </div>
  );
}
