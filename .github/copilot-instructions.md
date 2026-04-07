<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# InvestproX - Trading & Investment Dashboard

This is a Next.js project for an investment and trading dashboard application.
Domain: https://InvestproX.com

## Tech Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Project Structure
- `/src/app` - Next.js App Router pages
- `/src/components` - Reusable React components
- `/public` - Static assets

## Design Guidelines
- Use dark theme with slate color palette (slate-900, slate-800, slate-700)
- Primary accent color: emerald (emerald-400, emerald-500)
- Secondary colors: cyan, purple, orange for charts and indicators
- Use glassmorphism effects with backdrop-blur
- Cards should have rounded-2xl corners
- Use gradient backgrounds for important cards

## Component Patterns
- All client components should have "use client" directive
- Use Recharts for data visualization
- Use Lucide React for icons
- Follow responsive design with grid-cols-12 system

## Data
- Currently using mock data for demonstration
- Ready to integrate with real-time APIs for market data
