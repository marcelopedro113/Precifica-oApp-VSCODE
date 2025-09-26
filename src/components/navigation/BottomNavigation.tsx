import { Package, ShoppingCart, Target, DollarSign } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  {
    path: "/materiais",
    icon: Package,
    label: "Materiais",
  },
  {
    path: "/produtos", 
    icon: ShoppingCart,
    label: "Produtos",
  },
  {
    path: "/custos-fixos",
    icon: DollarSign,
    label: "Custos",
  },
  {
    path: "/metas",
    icon: Target,
    label: "Metas",
  },
];

export function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around py-2 px-4 safe-area-inset-bottom">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center py-2 px-4 rounded-lg transition-colors min-w-0 flex-1",
                isActive 
                  ? "text-primary bg-primary-soft" 
                  : "text-muted-foreground hover:text-foreground"
              )
            }
          >
            <item.icon className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}