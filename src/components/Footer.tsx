import Link from "next/link";

const groups = [
  {
    title: "Practice",
    links: [
      { href: "/learn", label: "Curriculum" },
      { href: "/challenges", label: "Library" },
      { href: "/practice", label: "Free practice" },
      { href: "/custom", label: "Custom text" },
    ],
  },
  {
    title: "Information",
    links: [
      { href: "/about", label: "About" },
      { href: "/instructions", label: "Instructions" },
      { href: "/help", label: "Help" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Privacy",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/cookies", label: "Cookies" },
      { href: "/terms", label: "Terms" },
      { href: "/donate", label: "Donate" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-card/60">
      <div className="shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-3">
          <Link href="/" className="text-lg font-bold tracking-tight">
            TypeFlow
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Structured typing practice with a 15-stage curriculum. Progress is
            stored in your browser, not on a server.
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} TypeFlow. All rights reserved.
          </p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-semibold">{group.title}</h2>
            <ul className="mt-3 space-y-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
