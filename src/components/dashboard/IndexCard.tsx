import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface IndexCardProps {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export function IndexCard({ name, value, change, changePercent }: IndexCardProps) {
  const isPositive = change >= 0;
  
  return (
    <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground">{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-2xl font-bold text-foreground">{value.toLocaleString()}</div>
          <div className="flex items-center gap-2">
            <Badge variant={isPositive ? "default" : "destructive"} className={
              isPositive 
                ? "bg-gain/10 text-gain border-gain/20 hover:bg-gain/20" 
                : "bg-loss/10 text-loss border-loss/20 hover:bg-loss/20"
            }>
              {isPositive ? "+" : ""}{change.toFixed(2)}
            </Badge>
            <span className={`text-sm font-medium ${isPositive ? "text-gain" : "text-loss"}`}>
              {isPositive ? "+" : ""}{changePercent.toFixed(2)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}