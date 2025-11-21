# 📊 Sales Analytics Dashboard

A lightweight React-based dashboard for visualizing sales data from processed CSV files. Built as an alternative to Power BI for exploring sales metrics.

## 🚀 Features

- 📈 **Three Main Views**
  - 👥 **Customer Performance** - Searchable customer table with region/country filters
  - 🌍 **Geography View** - Sales breakdown by region and country with bar charts
  - 📅 **Time Series View** - Interactive line charts with date range filtering

- 🎨 **UI Features**
  - 🌙 Dark mode support (persisted in localStorage)
  - 📱 Responsive design
  - 🔍 Interactive filtering and search
  - 📊 KPI cards with key metrics

## 🛠️ Tech Stack

- ⚛️ React 18 + TypeScript
- ⚡ Vite
- 🎨 Tailwind CSS
- 🎯 Lucide React (icons)
- 📄 Custom CSV parser

## 📁 Data Source

Loads processed CSV files from `data/gold/` directory:
- `sales_by_customer.csv` - Customer-level sales data
- `sales_by_geo.csv` - Geographic sales breakdown
- `sales_over_time.csv` - Time series sales data
- `sales_by_product.csv` - Product sales (available but not currently used)

> **Note:** Data comes from a Polars + DuckDB medallion pipeline (gold layer outputs)

## 🏃 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

