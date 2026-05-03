"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { TOP_LEAGUES } from "@/constants/sports";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Live", href: "/live" },
  { label: "All Sports", href: "/sports" },
  { label: "My Bets", href: "/my-bets" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 hidden lg:flex flex-col gap-4 py-4 overflow-y-auto">
      <nav className="space-y-0.5">
        {NAV_LINKS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "block px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === href
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
            )}
          >
            {label}
          </Link>
        ))}
      </nav>

      <div>
        <p className="px-3 text-xs font-bold uppercase text-muted-foreground mb-2">Top Leagues</p>
        <div className="space-y-0.5">
          {TOP_LEAGUES.map((league) => (
            <Link
              key={league.id}
              href={`/sports/football?league=${league.id}`}
              className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {league.name}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
