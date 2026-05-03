import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { BetSlipPanel } from "@/components/layout/BetSlipPanel";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-full">
      <Header />
      <div className="flex-1 overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 py-4 flex gap-4 h-full">
          <Sidebar />
          <main className="flex-1 overflow-y-auto min-w-0">{children}</main>
          <BetSlipPanel />
        </div>
      </div>
    </div>
  );
}
