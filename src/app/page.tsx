import { IndexCard } from "@/components/dashboard/IndexCard";
import { StockTable } from "@/components/dashboard/StockTable";
import { CandlestickChart } from "@/components/dashboard/CandlestickChart";
import {
  indices,
  topGainers,
  topLosers,
  candlestickData,
} from "@/data/mockData";
import ThemeSwitch from "@/components/themeSwitch";


export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
      <div className="flex items-center justify-end p-4">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-foreground">
            Stock Market Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Real-time market overview and analysis
          </p>
        </div>
        <div className="container mx-auto px-6 py-2">
          <ThemeSwitch />
        </div>
      </div>
        
      </header>

      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Market Indices */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Market Indices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {indices.map((index) => (
              <IndexCard
                key={index.name}
                name={index.name}
                value={index.value}
                change={index.change}
                changePercent={index.changePercent}
              />
            ))}
          </div>
        </section>

        {/* Top Gainers and Losers */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <StockTable title="Top Gainers" stocks={topGainers} />
          <StockTable title="Top Losers" stocks={topLosers} />
        </section>

        {/* Candlestick Chart */}
        <section>
          <CandlestickChart data={candlestickData} symbol="ADVANC" />
        </section>
      </main>
    </div>
  );
}
