import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { LiveSection } from "@/components/home/LiveSection";
import { TopLeagues } from "@/components/home/TopLeagues";
import { UpcomingMatches } from "@/components/home/UpcomingMatches";
import { SmartPicks } from "@/components/home/SmartPicks";

export default function HomePage() {
  return (
    <div className="space-y-2 pb-6">
      <HeroBanner />
      <FeaturedSection />
      <LiveSection />
      <TopLeagues />
      <SmartPicks />
      <UpcomingMatches />
    </div>
  );
}
