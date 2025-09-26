import { useState } from "react";
import { Calculator, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MobileHeader } from "@/components/ui/mobile-header";
import { MobileLayout } from "@/components/layout/MobileLayout";

export default function Metas() {
  const [faturamento, setFaturamento] = useState("");
  const [lucroDesejado, setLucroDesejado] = useState("");
  const [resultado, setResultado] = useState<any>(null);

  // Mock dos custos fixos - em produção, viria da página de custos fixos
  const custosFixosTotal = 4870.00; // Soma dos custos cadastrados

  const calcularMetas = () => {
    const fat = parseFloat(faturamento) || 0;
    const lucro = parseFloat(lucroDesejado) || 0;
    
    const sobra = fat - custosFixosTotal;
    const margemNecessaria = ((lucro / fat) * 100);
    const rateioFixo = ((custosFixosTotal / fat) * 100);
    
    setResultado({
      sobra,
      margemNecessaria,
      rateioFixo,
      metaLucro: lucro,
    });
  };

  return (
    <MobileLayout>
      <MobileHeader title="Metas" />
      
      <div className="p-4 space-y-6">
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calculator className="w-5 h-5 mr-2 text-primary" />
              Configurar Metas
            </CardTitle>
            <CardDescription>
              Defina seus objetivos com base nos custos fixos já cadastrados (R$ {custosFixosTotal.toFixed(2)})
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="faturamento">Faturamento Médio Mensal (R$)</Label>
              <Input
                id="faturamento"
                type="number"
                placeholder="Ex: 15000"
                value={faturamento}
                onChange={(e) => setFaturamento(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="custos-info">Custos Fixos Totais</Label>
              <div className="p-3 bg-muted rounded-md">
                <p className="text-sm font-medium">R$ {custosFixosTotal.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">
                  Calculado automaticamente dos custos cadastrados
                </p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="lucro">Lucro Desejado (R$)</Label>
              <Input
                id="lucro"
                type="number"
                placeholder="Ex: 3000"
                value={lucroDesejado}
                onChange={(e) => setLucroDesejado(e.target.value)}
              />
            </div>
            
            <Button 
              onClick={calcularMetas}
              className="w-full button-shadow"
              disabled={!faturamento || !lucroDesejado}
            >
              Calcular Metas
            </Button>
          </CardContent>
        </Card>

        {resultado && (
          <Card className="card-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                Resultados
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-soft p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">Sobra após custos fixos</p>
                  <p className="text-lg font-semibold text-primary">
                    R$ {resultado.sobra.toFixed(2)}
                  </p>
                </div>
                
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">Margem necessária</p>
                  <p className="text-lg font-semibold text-foreground">
                    {resultado.margemNecessaria.toFixed(1)}%
                  </p>
                </div>
                
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">Rateio de custos fixos</p>
                  <p className="text-lg font-semibold text-foreground">
                    {resultado.rateioFixo.toFixed(1)}%
                  </p>
                </div>
                
                <div className="bg-primary-soft p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">Meta de lucro</p>
                  <p className="text-lg font-semibold text-primary">
                    R$ {resultado.metaLucro.toFixed(2)}
                  </p>
                </div>
              </div>
              
              <div className="bg-accent p-3 rounded-lg mt-4">
                <p className="text-sm text-accent-foreground">
                  💡 <strong>Dica:</strong> Para atingir sua meta, seus produtos devem ter uma margem 
                  mínima de {resultado.margemNecessaria.toFixed(1)}% considerando os custos fixos.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MobileLayout>
  );
}