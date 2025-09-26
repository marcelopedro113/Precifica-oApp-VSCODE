import { Plus, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MobileHeader } from "@/components/ui/mobile-header";
import { MobileLayout } from "@/components/layout/MobileLayout";

// Mock data para demonstração
const materiais = [
  {
    id: 1,
    nome: "Farinha de Trigo",
    unidade: "kg",
    preco: 4.50,
    fornecedor: "Distribuidora ABC",
  },
  {
    id: 2,
    nome: "Açúcar Cristal",
    unidade: "kg",
    preco: 3.20,
    fornecedor: "Doces & Cia",
  },
  {
    id: 3,
    nome: "Ovos",
    unidade: "dúzia",
    preco: 8.00,
    fornecedor: "Granja Local",
  },
];

export default function Materiais() {
  return (
    <MobileLayout>
      <MobileHeader 
        title="Materiais"
        rightElement={
          <Button size="sm" className="button-shadow">
            <Plus className="w-4 h-4 mr-1" />
            Adicionar
          </Button>
        }
      />
      
      <div className="p-4 space-y-3">
        {materiais.map((material) => (
          <Card key={material.id} className="card-shadow">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{material.nome}</h3>
                  <p className="text-sm text-muted-foreground">{material.fornecedor}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">
                    R$ {material.preco.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">por {material.unidade}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {materiais.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Nenhum material cadastrado</p>
            <Button className="mt-4 button-shadow">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar primeiro material
            </Button>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}