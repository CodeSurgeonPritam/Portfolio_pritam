import { profile } from "@/lib/data";

/** Fade-style footer: one quiet line under the closing call to action. */
export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-8 text-xs text-muted sm:flex-row md:px-10">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Designed &amp; built by <span className="text-fg/80">{profile.firstName}</span>
        </p>
      </div>
    </footer>
  );
}
