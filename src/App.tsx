import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BottomNavigation } from "./components/navigation/BottomNavigation";
import Login from "./pages/Login";
import Materiais from "./pages/Materiais";
import Produtos from "./pages/Produtos";
import CustosFixos from "./pages/CustosFixos";
import Metas from "./pages/Metas";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="relative">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/materiais" element={<Materiais />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/custos-fixos" element={<CustosFixos />} />
            <Route path="/metas" element={<Metas />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <BottomNavigation />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
