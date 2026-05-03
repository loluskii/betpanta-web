import Link from "next/link";
import { SPORTS } from "@/constants/sports";

export default function SportsPage() {
  return (
    <div className="py-2">
      <h1 className="font-bold text-lg mb-4">All Sports</h1>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {SPORTS.map((sport) => (
          <Link
            key={sport.id}
            href={`/sports/${sport.slug}`}
            className="flex flex-col items-center gap-2 bg-card rounded-lg p-4 hover:bg-accent transition-colors text-center"
          >
            <span className="text-3xl">{sport.icon}</span>
            <span className="font-medium text-sm">{sport.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
