import {
  Atom,
  Braces,
  Database,
  Hexagon,
  Leaf,
  Radio,
  ShoppingBag,
  Smartphone,
  Triangle,
  Wind,
} from "lucide-react";

// The stack behind the projects above — shown as a logo strip (Fade's client row).
const STACK = [
  { label: "React", Icon: Atom },
  { label: "Next.js", Icon: Triangle },
  { label: "TypeScript", Icon: Braces },
  { label: "Node.js", Icon: Hexagon },
  { label: "MongoDB", Icon: Leaf },
  { label: "PostgreSQL", Icon: Database },
  { label: "Tailwind CSS", Icon: Wind },
  { label: "Shopify", Icon: ShoppingBag },
  { label: "React Native", Icon: Smartphone },
  { label: "Socket.io", Icon: Radio },
];

export default function StackMarquee() {
  return (
    <section aria-label="Tech stack" className="relative border-y border-white/[0.06] py-10">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-[marquee_45s_linear_infinite] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 || undefined}
              className="flex shrink-0 items-center gap-16 pr-16"
            >
              {STACK.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 whitespace-nowrap font-display text-xl font-semibold tracking-tight text-fg/45 transition-colors duration-300 hover:text-fg/80 md:text-2xl"
                >
                  <Icon size={22} strokeWidth={1.75} />
                  {label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
