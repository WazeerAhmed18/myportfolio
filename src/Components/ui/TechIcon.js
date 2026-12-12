import Image from "next/image";
import { tech } from "@/data/tech";

/**
 * Renders a technology's official mark. `colored` paints it in its brand colour;
 * otherwise it inherits currentColor (image-based marks are desaturated instead).
 */
export default function TechIcon({ id, size = 20, colored = false, className = "", title = true }) {
  const t = tech[id];
  if (!t) return null;

  if (t.image) {
    return (
      <Image
        src={t.image}
        alt={title ? t.name : ""}
        width={size}
        height={size}
        className={`rounded-[22%] transition-[filter] duration-300 ${colored ? "" : "grayscale"} ${className}`}
      />
    );
  }

  const { Icon } = t;
  return (
    <Icon
      size={size}
      className={className}
      style={colored ? { color: t.color } : undefined}
      aria-label={title ? t.name : undefined}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    />
  );
}

export function TechChip({ id }) {
  const t = tech[id];
  if (!t) return null;
  return (
    <span className="chip transition-colors duration-300 hover:border-white/25 hover:text-paper">
      <TechIcon id={id} size={13} colored title={false} />
      {t.name}
    </span>
  );
}
