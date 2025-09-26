import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
}

export function MobileLayout({ children, className }: MobileLayoutProps) {
  return (
    <div className={cn("min-h-screen bg-background", className)}>
      <main className="pb-20">
        {children}
      </main>
    </div>
  );
}