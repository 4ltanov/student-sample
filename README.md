# InvestPro - Trading & Investment Dashboard

A modern, responsive investment and trading dashboard built with Next.js, TypeScript, and Tailwind CSS.

![Dashboard Preview](https://via.placeholder.com/800x400?text=InvestPro+Dashboard)

## Features

- 📊 **Dashboard Overview** - View total balance, profit, ROI, and portfolio performance
- 📈 **Portfolio Chart** - Interactive charts showing investment growth over time
- 🎯 **Asset Allocation** - Visual breakdown of your portfolio distribution
- 📋 **Market Table** - Real-time market data for stocks and crypto
- 💹 **Trading Interface** - Quick trade execution with order book and recent trades
- 🔔 **Price Alerts** - Get notified when assets hit your target prices
- 📰 **Market News** - Stay updated with the latest market news

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/investmen.git
cd investmen
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main dashboard page
│   ├── trading/          # Trading interface
│   ├── portfolio/        # Portfolio management
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── Sidebar.tsx       # Navigation sidebar
│   ├── Header.tsx        # Top header with search
│   ├── StatsCards.tsx    # Statistics cards
│   ├── PortfolioChart.tsx# Portfolio performance chart
│   ├── MarketTable.tsx   # Market data table
│   ├── AssetAllocation.tsx# Pie chart for allocation
│   ├── QuickTrade.tsx    # Quick trade widget
│   ├── RecentTransactions.tsx # Transaction history
│   ├── PriceAlerts.tsx   # Alert notifications
│   └── MarketNews.tsx    # News feed
```

## Pages

- `/` - Main Dashboard
- `/trading` - Trading Interface with order book
- `/portfolio` - Portfolio Management

## Customization

### Theming

The app uses a dark theme by default with the following color palette:
- Background: Slate 950
- Cards: Slate 900 with borders
- Accent: Emerald for positive, Red for negative
- Charts: Emerald, Cyan, Purple, Orange

You can modify the colors in `src/app/globals.css` and component files.

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Or use the [Vercel Platform](https://vercel.com/new) for automatic deployments.

## License

MIT License - feel free to use this project for your own purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
