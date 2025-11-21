import { useState, useMemo } from 'react';
import { GeoData } from '../utils/csvLoader';
import { KPICard } from './KPICard';

interface GeographyViewProps {
  data: GeoData[];
  darkMode: boolean;
}

export function GeographyView({ data, darkMode }: GeographyViewProps) {
  const [selectedRegion, setSelectedRegion] = useState('');
  const [topN, setTopN] = useState(20);

  const regions = useMemo(() => {
    const uniqueRegions = Array.from(new Set(data.map(d => d.Region))).sort();
    return uniqueRegions;
  }, [data]);

  const regionData = useMemo(() => {
    const regionMap = new Map<string, { quantity: number; orders: number }>();
    data.forEach(d => {
      const existing = regionMap.get(d.Region) || { quantity: 0, orders: 0 };
      regionMap.set(d.Region, {
        quantity: existing.quantity + d.TotalQuantity,
        orders: existing.orders + d.DistinctOrders
      });
    });
    return Array.from(regionMap.entries())
      .map(([region, stats]) => ({ region, ...stats }))
      .sort((a, b) => b.quantity - a.quantity);
  }, [data]);

  const filteredCountryData = useMemo(() => {
    const filtered = selectedRegion
      ? data.filter(d => d.Region === selectedRegion)
      : data;
    return filtered.slice(0, topN);
  }, [data, selectedRegion, topN]);

  const maxCountryValue = useMemo(() => {
    return Math.max(...filteredCountryData.map(d => d.TotalQuantity));
  }, [filteredCountryData]);

  const maxRegionValue = useMemo(() => {
    return Math.max(...regionData.map(d => d.quantity));
  }, [regionData]);

  const kpis = useMemo(() => {
    const totalQuantity = data.reduce((sum, d) => sum + d.TotalQuantity, 0);
    const totalCountries = data.length;
    const totalOrders = data.reduce((sum, d) => sum + d.DistinctOrders, 0);
    return { totalQuantity, totalCountries, totalOrders };
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard title="Total Units Sold" value={kpis.totalQuantity} darkMode={darkMode} />
        <KPICard title="Countries" value={kpis.totalCountries} darkMode={darkMode} />
        <KPICard title="Distinct Orders" value={kpis.totalOrders} darkMode={darkMode} />
      </div>

      <div className={`p-6 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Sales by Region
        </h3>
        <div className="space-y-3">
          {regionData.map((item) => (
            <div key={item.region}>
              <div className="flex justify-between items-center mb-1">
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {item.region}
                </span>
                <span className={`text-sm font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  {item.quantity.toLocaleString()}
                </span>
              </div>
              <div className={`w-full h-8 rounded-lg overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                  style={{ width: `${(item.quantity / maxRegionValue) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`p-6 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-4">
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Sales by Country
          </h3>
          <div className="flex gap-3">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className={`px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="">All Regions</option>
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
            <select
              value={topN}
              onChange={(e) => setTopN(Number(e.target.value))}
              className={`px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value={10}>Top 10</option>
              <option value={20}>Top 20</option>
              <option value={50}>Top 50</option>
              <option value={data.length}>All</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          {filteredCountryData.map((item, index) => (
            <div key={item.CountryName}>
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    #{index + 1}
                  </span>
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {item.CountryName}
                  </span>
                  <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    ({item.DistinctOrders} orders)
                  </span>
                </div>
                <span className={`text-sm font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  {item.TotalQuantity.toLocaleString()}
                </span>
              </div>
              <div className={`w-full h-6 rounded overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500"
                  style={{ width: `${(item.TotalQuantity / maxCountryValue) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
