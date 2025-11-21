import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { CustomerData } from '../utils/csvLoader';
import { KPICard } from './KPICard';

interface CustomerPerformanceProps {
  data: CustomerData[];
  darkMode: boolean;
}

export function CustomerPerformance({ data, darkMode }: CustomerPerformanceProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');

  const regions = useMemo(() => {
    const uniqueRegions = Array.from(new Set(data.map(d => d.Region))).sort();
    return uniqueRegions;
  }, [data]);

  const countries = useMemo(() => {
    const filteredData = selectedRegion
      ? data.filter(d => d.Region === selectedRegion)
      : data;
    const uniqueCountries = Array.from(new Set(filteredData.map(d => d.CountryName))).sort();
    return uniqueCountries;
  }, [data, selectedRegion]);

  const filteredData = useMemo(() => {
    return data.filter(customer => {
      const matchesSearch = customer.CustomerName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRegion = !selectedRegion || customer.Region === selectedRegion;
      const matchesCountry = !selectedCountry || customer.CountryName === selectedCountry;
      return matchesSearch && matchesRegion && matchesCountry;
    });
  }, [data, searchTerm, selectedRegion, selectedCountry]);

  const kpis = useMemo(() => {
    const totalQuantity = filteredData.reduce((sum, d) => sum + d.TotalQuantity, 0);
    const activeCustomers = filteredData.length;
    const totalOrders = filteredData.reduce((sum, d) => sum + d.DistinctOrders, 0);
    return { totalQuantity, activeCustomers, totalOrders };
  }, [filteredData]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard title="Total Units Sold" value={kpis.totalQuantity} darkMode={darkMode} />
        <KPICard title="Active Customers" value={kpis.activeCustomers} darkMode={darkMode} />
        <KPICard title="Distinct Orders" value={kpis.totalOrders} darkMode={darkMode} />
      </div>

      <div className={`p-6 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
            <input
              type="text"
              placeholder="Search by customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>

          <select
            value={selectedRegion}
            onChange={(e) => {
              setSelectedRegion(e.target.value);
              setSelectedCountry('');
            }}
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
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className={`px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          >
            <option value="">All Countries</option>
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Rank
                </th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Customer Name
                </th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  City
                </th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Country
                </th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Region
                </th>
                <th className={`px-4 py-3 text-right text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Total Quantity
                </th>
                <th className={`px-4 py-3 text-right text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Orders
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.slice(0, 50).map((customer, index) => (
                <tr
                  key={customer.CustomerId}
                  className={`border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}
                >
                  <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {index + 1}
                  </td>
                  <td className={`px-4 py-3 text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {customer.CustomerName}
                  </td>
                  <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {customer.City}
                  </td>
                  <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {customer.CountryName}
                  </td>
                  <td className={`px-4 py-3 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {customer.Region}
                  </td>
                  <td className={`px-4 py-3 text-sm text-right font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    {customer.TotalQuantity.toLocaleString()}
                  </td>
                  <td className={`px-4 py-3 text-sm text-right ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {customer.DistinctOrders.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredData.length > 50 && (
          <p className={`mt-4 text-sm text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Showing top 50 of {filteredData.length.toLocaleString()} customers
          </p>
        )}
      </div>
    </div>
  );
}
