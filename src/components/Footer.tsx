import { profile } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <p className="font-mono text-xs">Next.js · react-three-fiber · Tailwind</p>
        <a href="#top" className="link-underline hover:text-paper">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
