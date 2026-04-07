import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCards from "@/components/StatsCards";
import PortfolioChart from "@/components/PortfolioChart";
import MarketTable from "@/components/MarketTable";
import AssetAllocation from "@/components/AssetAllocation";
import RecentTransactions from "@/components/RecentTransactions";
import QuickTrade from "@/components/QuickTrade";
import MarketNews from "@/components/MarketNews";
import PriceAlerts from "@/components/PriceAlerts";
import MarketTicker from "@/components/MarketTicker";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <div className="lg:ml-64">
        <MarketTicker />
        <Header />
        <main className="p-4 sm:p-6 space-y-4 sm:space-y-6 pb-20 lg:pb-6">
          {/* Stats Cards */}
          <StatsCards />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
            {/* Portfolio Chart - Takes 8 columns on desktop */}
            <div className="lg:col-span-8">
              <PortfolioChart />
            </div>

            {/* Asset Allocation - Takes 4 columns on desktop */}
            <div className="lg:col-span-4">
              <AssetAllocation />
            </div>
          </div>

          {/* Market Table */}
          <MarketTable />

          {/* Bottom Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6">
            {/* Recent Transactions */}
            <div className="md:col-span-2 lg:col-span-5">
              <RecentTransactions />
            </div>

            {/* Quick Trade */}
            <div className="md:col-span-1 lg:col-span-3">
              <QuickTrade />
            </div>

            {/* Right Section */}
            <div className="md:col-span-1 lg:col-span-4 space-y-4 sm:space-y-6">
              <PriceAlerts />
              <MarketNews />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
