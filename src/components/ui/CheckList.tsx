import { Check } from "lucide-react";

/** Small checkmark bullet list — used under service cards (homepage + /services). */
export default function CheckList({
  items,
  twoColumn = false,
}: {
  items: readonly string[];
  /** Wrap into 2 columns once space allows — for longer (5-6 item) lists so they don't run tall and narrow. */
  twoColumn?: boolean;
}) {
  if (!items.length) return null;
  return (
    <ul
      className={
        twoColumn
          ? "mt-4 grid grid-cols-1 gap-x-5 gap-y-1.5 sm:grid-cols-2"
          : "mt-4 space-y-1.5"
      }
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-xs text-fg/70">
          <Check size={13} className="shrink-0 text-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}
