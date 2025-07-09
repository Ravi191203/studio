import { Cpu } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card/50 px-4 md:px-6">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="flex md:hidden" />
        <Cpu className="h-7 w-7 text-primary" />
        <h1 className="font-headline text-xl font-semibold tracking-tight">
          Source Hub
        </h1>
      </div>
    </header>
  );
}
