import { Plus, ChevronRight, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MobileHeader } from "@/components/ui/mobile-header";
import { MobileLayout } from "@/components/layout/MobileLayout";

// Mock data para demonstração
const produtos = [
  {
    id: 1,
    nome: "Bolo de Chocolate",
    foto: null,
    valorSugerido: 35.00,
    categoria: "Bolos",
  },
  {
    id: 2,
    nome: "Pão de Açúcar",
    foto: null,
    valorSugerido: 8.50,
    categoria: "Pães",
  },
  {
    id: 3,
    nome: "Torta de Limão",
    foto: null,
    valorSugerido: 42.00,
    categoria: "Tortas",
  },
];

export default function Produtos() {
  return (
    <MobileLayout>
      <MobileHeader 
        title="Produtos"
        rightElement={
          <Button size="sm" className="button-shadow">
            <Plus className="w-4 h-4 mr-1" />
            Adicionar
          </Button>
        }
      />
      
      <div className="p-4 space-y-3">
        {produtos.map((produto) => (
          <Card key={produto.id} className="card-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                    {produto.foto ? (
                      <img src={produto.foto} alt={produto.nome} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <span className="text-xs text-muted-foreground">Foto</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{produto.nome}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {produto.categoria}
                      </Badge>
                      <span className="text-sm font-semibold text-primary">
                        R$ {produto.valorSugerido.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
        
        {produtos.length === 0 && (
          <div className="text-center py-12">
            <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Nenhum produto cadastrado</p>
            <Button className="mt-4 button-shadow">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar primeiro produto
            </Button>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}