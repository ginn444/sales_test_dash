import { useState, useMemo } from 'react';
import { TimeSeriesData } from '../utils/csvLoader';
import { KPICard } from './KPICard';

interface TimeSeriesViewProps {
  data: TimeSeriesData[];
  darkMode: boolean;
}

export function TimeSeriesView({ data, darkMode }: TimeSeriesViewProps) {
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [showOrders, setShowOrders] = useState(false);

  const filteredData = useMemo(() => {
    if (!dateRange.start && !dateRange.end) return data;

    return data.filter(d => {
      const date = new Date(d.OrderDate);
      const start = dateRange.start ? new Date(dateRange.start) : null;
      const end = dateRange.end ? new Date(dateRange.end) : null;

      if (start && date < start) return false;
      if (end && date > end) return false;
      return true;
    });
  }, [data, dateRange]);

  const kpis = useMemo(() => {
    const totalQuantity = filteredData.reduce((sum, d) => sum + d.TotalQuantity, 0);
    const avgQuantity = Math.round(totalQuantity / filteredData.length);
    const totalOrders = filteredData.reduce((sum, d) => sum + d.DistinctOrders, 0);
    return { totalQuantity, avgQuantity, totalOrders };
  }, [filteredData]);

  const chartData = useMemo(() => {
    const maxQuantity = Math.max(...filteredData.map(d => d.TotalQuantity));
    const maxOrders = Math.max(...filteredData.map(d => d.DistinctOrders));
    return { maxQuantity, maxOrders };
  }, [filteredData]);

  const minDate = data.length > 0 ? data[0].OrderDate : '';
  const maxDate = data.length > 0 ? data[data.length - 1].OrderDate : '';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard title="Total Units Sold" value={kpis.totalQuantity} darkMode={darkMode} />
        <KPICard title="Average Daily Sales" value={kpis.avgQuantity} darkMode={darkMode} />
        <KPICard title="Total Orders" value={kpis.totalOrders} darkMode={darkMode} />
      </div>

      <div className={`p-6 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Sales Over Time
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2">
              <label className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                From:
              </label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                min={minDate}
                max={maxDate}
                className={`px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  darkMode
                    ? 'bg-gray-700 border-gray-600 text-white'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
            <div className="flex items-center gap-2">
              <label className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                To:
              </label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                min={minDate}
                max={maxDate}
                className={`px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  darkMode
                    ? 'bg-gray-700 border-gray-600 text-white'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOrders}
                onChange={(e) => setShowOrders(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Show Orders
              </span>
            </label>
          </div>
        </div>

        <div className="relative h-96">
          <div className="absolute inset-0 flex flex-col">
            <div className="flex-1 relative">
              <svg className="w-full h-full">
                {filteredData.map((d, i) => {
                  if (i === 0) return null;

                  const prevD = filteredData[i - 1];
                  const x1 = ((i - 1) / (filteredData.length - 1)) * 100;
                  const x2 = (i / (filteredData.length - 1)) * 100;

                  const y1Quantity = 100 - (prevD.TotalQuantity / chartData.maxQuantity) * 85;
                  const y2Quantity = 100 - (d.TotalQuantity / chartData.maxQuantity) * 85;

                  return (
                    <g key={i}>
                      <line
                        x1={`${x1}%`}
                        y1={`${y1Quantity}%`}
                        x2={`${x2}%`}
                        y2={`${y2Quantity}%`}
                        stroke={darkMode ? '#60a5fa' : '#2563eb'}
                        strokeWidth="2"
                        className="transition-all"
                      />
                      <circle
                        cx={`${x2}%`}
                        cy={`${y2Quantity}%`}
                        r="3"
                        fill={darkMode ? '#60a5fa' : '#2563eb'}
                        className="hover:r-5 transition-all cursor-pointer"
                      >
                        <title>{`${d.OrderDate}: ${d.TotalQuantity.toLocaleString()} units`}</title>
                      </circle>

                      {showOrders && (
                        <>
                          <line
                            x1={`${x1}%`}
                            y1={`${100 - (prevD.DistinctOrders / chartData.maxOrders) * 85}%`}
                            x2={`${x2}%`}
                            y2={`${100 - (d.DistinctOrders / chartData.maxOrders) * 85}%`}
                            stroke={darkMode ? '#34d399' : '#059669'}
                            strokeWidth="2"
                            strokeDasharray="4"
                            className="transition-all"
                          />
                          <circle
                            cx={`${x2}%`}
                            cy={`${100 - (d.DistinctOrders / chartData.maxOrders) * 85}%`}
                            r="3"
                            fill={darkMode ? '#34d399' : '#059669'}
                            className="hover:r-5 transition-all cursor-pointer"
                          >
                            <title>{`${d.OrderDate}: ${d.DistinctOrders} orders`}</title>
                          </circle>
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className={`flex justify-between items-center pt-2 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {filteredData[0]?.OrderDate}
              </span>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {filteredData[Math.floor(filteredData.length / 2)]?.OrderDate}
              </span>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {filteredData[filteredData.length - 1]?.OrderDate}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-blue-600"></div>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Total Quantity
            </span>
          </div>
          {showOrders && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-emerald-600" style={{ backgroundImage: 'repeating-linear-gradient(to right, currentColor 0, currentColor 4px, transparent 4px, transparent 8px)' }}></div>
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Distinct Orders
              </span>
            </div>
          )}
        </div>
      </div>

      <div className={`p-6 rounded-lg shadow-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Daily Sales Data
        </h3>
        <div className="overflow-x-auto max-h-96">
          <table className="w-full">
            <thead className={`sticky top-0 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Date
                </th>
                <th className={`px-4 py-3 text-right text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Total Quantity
                </th>
                <th className={`px-4 py-3 text-right text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Distinct Orders
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr
                  key={item.OrderDate}
                  className={`border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}
                >
                  <td className={`px-4 py-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {new Date(item.OrderDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td className={`px-4 py-2 text-sm text-right font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    {item.TotalQuantity.toLocaleString()}
                  </td>
                  <td className={`px-4 py-2 text-sm text-right ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {item.DistinctOrders.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
