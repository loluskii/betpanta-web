import { LiveEventCard } from "@/components/events/LiveEventCard";
import { MarketTabs } from "@/components/betting/MarketTabs";
import { MOCK_LIVE_EVENTS } from "@/constants/mockData";

export default function LivePage() {
  return (
    <div>
      <MarketTabs />
      <div className="mt-2 space-y-2">
        <p className="text-xs text-muted-foreground px-1">
          {MOCK_LIVE_EVENTS.length} live events
        </p>
        {MOCK_LIVE_EVENTS.map((event) => (
          <LiveEventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
