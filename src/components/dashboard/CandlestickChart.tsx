"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ComposedChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface CandleData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface CandlestickChartProps {
  data: CandleData[];
  symbol: string;
}

// Custom candlestick component using bars
const CandlestickBar = (props: any) => {
  const { payload, x, y, width, height } = props;
  if (!payload) return null;
  
  const { open, high, low, close } = payload;
  const isPositive = close >= open;
  const color = isPositive ? "#22c55e" : "#ef4444";
  
  const bodyHeight = Math.abs(close - open);
  const bodyY = Math.min(close, open);
  const wickTop = high;
  const wickBottom = low;
  
  // Scale calculations (simplified)
  const scale = height / (high - low || 1);
  const candleHeight = bodyHeight * scale;
  const candleY = y + (wickTop - Math.max(close, open)) * scale;
  
  return (
    <g>
      {/* Wick line */}
      <line 
        x1={x + width / 2} 
        y1={y + (wickTop - high) * scale} 
        x2={x + width / 2} 
        y2={y + (wickTop - low) * scale} 
        stroke={color} 
        strokeWidth={1}
      />
      {/* Body rectangle */}
      <rect 
        x={x + width * 0.2} 
        y={candleY} 
        width={width * 0.6} 
        height={Math.max(candleHeight, 2)} 
        fill={isPositive ? "transparent" : color}
        stroke={color}
        strokeWidth={1}
      />
    </g>
  );
};

export function CandlestickChart({ data, symbol }: CandlestickChartProps) {
  return (
    <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">{symbol} - Candlestick Chart</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="date" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                domain={['dataMin - 10', 'dataMax + 10']}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))"
                }}
                formatter={(value: any, name: string) => [
                  `฿${Number(value).toFixed(2)}`, 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
              />
              <Bar dataKey="close" fill="hsl(var(--primary))" opacity={0.8} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}