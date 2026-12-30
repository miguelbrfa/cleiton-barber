import Image from "next/image";

export function PhotoSlot({
  label,
  src,
  aspect = "aspect-[4/5]",
  className = "",
  tone = "dark",
  priority = false,
}: {
  label: string;
  src?: string;
  aspect?: string;
  className?: string;
  tone?: "dark" | "light";
  priority?: boolean;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden border ${aspect} ${className}`.trim()} style={{ borderColor: tone === "light" ? "#cec4b2" : "#3a3a3a" }}>
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          decoding="async"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
    );
  }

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
      </div>
    </div>
  );
}
