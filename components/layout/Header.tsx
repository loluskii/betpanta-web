"use client";

import Link from "next/link";
import { Search, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SPORTS } from "@/constants/sports";
import { useUIStore } from "@/store/uiStore";
import type { SportSlug } from "@/types";
import { cn } from "@/lib/utils";

export function Header() {
  const { activeSport, setActiveSport } = useUIStore();

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center gap-4 h-14">
          <Link href="/" className="text-primary font-extrabold text-xl tracking-tight shrink-0">
            BetPanta
          </Link>

          <nav className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar flex-1">
            {SPORTS.map((sport) => (
              <button
                key={sport.id}
                onClick={() => setActiveSport(sport.slug as SportSlug)}
                className={cn(
                  "flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded text-sm font-medium transition-colors",
                  activeSport === sport.slug
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {sport.icon} {sport.name}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-surface rounded-lg px-3 py-1.5">
              <Search size={14} className="text-muted-foreground" />
              <input
                placeholder="Search events..."
                className="bg-transparent text-sm outline-none w-40 placeholder:text-muted-foreground"
              />
            </div>
            <Button variant="outline" size="sm" className="border-border">
              <LogIn size={14} className="mr-1" /> Log in
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <UserPlus size={14} className="mr-1" /> Join now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
