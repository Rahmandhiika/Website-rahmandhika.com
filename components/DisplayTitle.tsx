// The display face is reserved for names (D-045): the hero name, project titles, case study titles.
export function DisplayTitle({
  text,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return <Tag className={`font-display font-extrabold tracking-[-0.02em] leading-[1.02] ${className}`}>{text}</Tag>;
}
