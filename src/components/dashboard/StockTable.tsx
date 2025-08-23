import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
}

interface StockTableProps {
  title: string;
  stocks: Stock[];
}

export function StockTable({ title, stocks }: StockTableProps) {
  return (
    <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stocks.map((stock) => {
            const isPositive = stock.change >= 0;
            return (
              <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/30 hover:bg-secondary/50 transition-colors duration-200">
                <div className="flex-1">
                  <div className="font-semibold text-foreground">{stock.symbol}</div>
                  <div className="text-sm text-muted-foreground truncate">{stock.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-foreground">฿{stock.price.toFixed(2)}</div>
                  <div className="flex items-center gap-1 justify-end">
                    <Badge variant={isPositive ? "default" : "destructive"} className={
                      isPositive 
                        ? "bg-gain/10 text-gain border-gain/20 text-xs" 
                        : "bg-loss/10 text-loss border-loss/20 text-xs"
                    }>
                      {isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%
                    </Badge>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}