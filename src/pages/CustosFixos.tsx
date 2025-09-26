import { Plus, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MobileHeader } from "@/components/ui/mobile-header";
import { MobileLayout } from "@/components/layout/MobileLayout";

// Mock data para demonstração
const custosFixos = [
  {
    id: 1,
    nome: "Aluguel do Local",
    valor: 2500.00,
    categoria: "Imóvel",
    recorrencia: "Mensal",
  },
  {
    id: 2,
    nome: "Energia Elétrica",
    valor: 450.00,
    categoria: "Utilidades",
    recorrencia: "Mensal",
  },
  {
    id: 3,
    nome: "Funcionário - Maria",
    valor: 1800.00,
    categoria: "Pessoal",
    recorrencia: "Mensal",
  },
  {
    id: 4,
    nome: "Internet",
    valor: 120.00,
    categoria: "Utilidades",
    recorrencia: "Mensal",
  },
];

const getCategoryColor = (categoria: string) => {
  const colors = {
    "Imóvel": "bg-blue-100 text-blue-800",
    "Utilidades": "bg-green-100 text-green-800", 
    "Pessoal": "bg-purple-100 text-purple-800",
    "Outros": "bg-gray-100 text-gray-800",
  };
  return colors[categoria as keyof typeof colors] || colors["Outros"];
};

export default function CustosFixos() {
  const totalCustos = custosFixos.reduce((total, custo) => total + custo.valor, 0);

  return (
    <MobileLayout>
      <MobileHeader 
        title="Custos Fixos"
        rightElement={
          <Button size="sm" className="button-shadow">
            <Plus className="w-4 h-4 mr-1" />
            Adicionar
          </Button>
        }
      />
      
      <div className="p-4 space-y-4">
        {/* Card com total dos custos */}
        <Card className="card-shadow bg-primary-soft">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Mensal</p>
                <p className="text-2xl font-bold text-primary">
                  R$ {totalCustos.toFixed(2)}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        {/* Lista de custos fixos */}
        <div className="space-y-3">
          {custosFixos.map((custo) => (
            <Card key={custo.id} className="card-shadow">
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{custo.nome}</h3>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getCategoryColor(custo.categoria)}`}
                      >
                        {custo.categoria}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {custo.recorrencia}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">
                      R$ {custo.valor.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">por mês</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {custosFixos.length === 0 && (
            <div className="text-center py-12">
              <DollarSign className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum custo fixo cadastrado</p>
              <Button className="mt-4 button-shadow">
                <Plus className="w-4 h-4 mr-2" />
                Adicionar primeiro custo fixo
              </Button>
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}